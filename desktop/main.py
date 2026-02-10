import sys
import requests
from PyQt5.QtWidgets import (
    QApplication, QWidget, QVBoxLayout,
    QPushButton, QLabel, QFileDialog, QMessageBox
)
from matplotlib.backends.backend_qt5agg import FigureCanvasQTAgg as FigureCanvas
from matplotlib.figure import Figure


class App(QWidget):
    def __init__(self):
        super().__init__()

        self.setWindowTitle("Chemical Equipment Visualizer (Desktop)")
        self.setGeometry(200, 200, 700, 600)

        layout = QVBoxLayout()

        self.label = QLabel("Upload CSV to Analyze")
        layout.addWidget(self.label)

        self.button = QPushButton("Upload CSV")
        self.button.clicked.connect(self.upload_file)
        layout.addWidget(self.button)

        self.history_button = QPushButton("Load History")
        self.history_button.clicked.connect(self.load_history)
        layout.addWidget(self.history_button)

        self.history_label = QLabel("")
        layout.addWidget(self.history_label)

        self.figure = Figure()
        self.canvas = FigureCanvas(self.figure)
        layout.addWidget(self.canvas)

        self.setLayout(layout)

    def upload_file(self):
        file_path, _ = QFileDialog.getOpenFileName(
            self, "Select CSV File", "", "CSV Files (*.csv)"
        )

        if not file_path:
            return

        files = {"file": open(file_path, "rb")}

        try:
            response = requests.post(
                "http://127.0.0.1:8000/upload/",
                files=files
            )

            # ✅ FIX: Accept both 200 and 201
            if response.status_code in [200, 201]:
                data = response.json()

                QMessageBox.information(
                    self,
                    "Success",
                    "File uploaded successfully!"
                )

                self.label.setText("✅ Upload Successful!\n\n"
                   f"Total Equipment: {data['total_equipment']} | "
                   f"Avg Flowrate: {data['avg_flowrate']} | "
                   f"Avg Pressure: {data['avg_pressure']} | "
                   f"Avg Temperature: {data['avg_temperature']}")


                self.plot_chart(data["type_distribution"])

            else:
                QMessageBox.warning(
                    self,
                    "Upload Failed",
                    f"Server Error:\n{response.text}"
                )

        except Exception as e:
            QMessageBox.critical(
                self,
                "Error",
                f"Exception occurred:\n{str(e)}"
            )

    def load_history(self):
        try:
            response = requests.get("http://127.0.0.1:8000/history/")

            if response.status_code == 200:
                data = response.json()

                history_text = "Last 5 Uploads:\n\n"

                for item in data:
                    history_text += (
                        f"ID: {item['id']} | "
                        f"{item['file_name']} | "
                        f"Total: {item['total_equipment']}\n"
                    )

                self.history_label.setText(history_text)
            else:
                self.history_label.setText("Failed to load history.")

        except Exception as e:
            self.history_label.setText(f"Error: {str(e)}")

    def plot_chart(self, distribution):
        self.figure.clear()
        ax = self.figure.add_subplot(111)

        types = list(distribution.keys())
        counts = list(distribution.values())

        ax.bar(types, counts)
        ax.set_title("Equipment Type Distribution")
        ax.set_xlabel("Equipment Type")
        ax.set_ylabel("Count")

        self.canvas.draw()


if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = App()
    window.show()
    sys.exit(app.exec_())
