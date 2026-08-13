import JSZip from 'jszip';

export async function downloadProjectBundle() {
  const JSZipClass = typeof JSZip === 'function' ? JSZip : (JSZip as any)?.default || JSZip;
  const zip = new JSZipClass();

  // Root files
  zip.file(
    'README.md',
    `# Smart Attendance & Performance Analyzer (R23 Academic Alignment)

A full-stack academic web application and Python OpenCV/Tkinter desktop GUI for automated attendance tracking, vector matching, and student performance correlation analytics.

---

## 🚀 Running in VS Code (Visual Studio Code)

### Option 1: Running the React & Express Web Application

1. **Open the project folder** in VS Code (\`File\` > \`Open Folder...\`).
2. **Open Integrated Terminal** in VS Code (\`Ctrl + ~\`).
3. **Install Dependencies**:
   \`\`\`bash
   npm install
   \`\`\`
4. **Start the Development Server**:
   \`\`\`bash
   npm run dev
   \`\`\`
5. **Open Preview**:
   Navigate to \`http://localhost:3000\` in your web browser.

---

### Option 2: Running via VS Code Launch Configurations (Debugging)

Press \`F5\` or go to the **Run and Debug** tab in VS Code sidebar (\`Ctrl + Shift + D\`):
- Select **"Run Dev Server (VS Code Debugger)"** and press **Play (F5)** to start the web app.
- Select **"Run Python Desktop GUI (Tkinter)"** and press **Play (F5)** to launch the Python camera application.

---

### Option 3: Running the Python Desktop Application (\`project17_gui.py\`)

1. Ensure Python 3 is installed on your computer.
2. Install Python package dependencies:
   \`\`\`bash
   pip install opencv-python pillow pandas matplotlib numpy
   \`\`\`
3. Run the desktop application:
   \`\`\`bash
   python project17_gui.py
   \`\`\`
`
  );

  // Python GUI Code
  zip.file(
    'project17_gui.py',
    `# ==============================================================================
# PROJECT 17: SMART ATTENDANCE & PERFORMANCE ANALYZER (DESKTOP GUI)
# Stack: Python 3, Tkinter GUI, OpenCV (cv2), PIL, Pandas, Matplotlib, NumPy
# R23 Alignment: Sem-I Programming + Sem-II Data Structures + Linear Algebra
#
# PIP DEPENDENCIES:
#   pip install opencv-python pillow pandas matplotlib numpy
# ==============================================================================

import os
import csv
import time
import math
import datetime
import numpy as np
import pandas as pd
import cv2
from PIL import Image, ImageTk

import tkinter as tk
from tkinter import ttk, messagebox

import matplotlib
matplotlib.use("TkAgg")
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
import matplotlib.pyplot as plt

STUDENT_DATABASE = [
    {
        'rollNo': '25621A4201',
        'name': 'P. Sai Teja',
        'dept': 'CSE',
        'vector': [0.18, 0.41, -0.20, 0.85, 0.30, -0.08, 0.72, 0.09],
        'lac': 78, 'physics': 75, 'ip': 80, 'ed': 70, 'beee': 72,
        'attendance_pct': 78.0, 'total_classes': 68, 'attended': 53
    },
    {
        'rollNo': '25621A4202',
        'name': 'B. Sri Lakshmi',
        'dept': 'CSE',
        'vector': [0.05, 0.50, -0.30, 0.92, 0.40, -0.05, 0.82, 0.02],
        'lac': 96, 'physics': 94, 'ip': 98, 'ed': 90, 'beee': 95,
        'attendance_pct': 97.0, 'total_classes': 68, 'attended': 66
    }
]

def euclidean_distance(vec1, vec2):
    u = np.array(vec1, dtype=float)
    v = np.array(vec2, dtype=float)
    dist = np.linalg.norm(u - v)
    confidence = max(0.0, min(100.0, (1.0 - dist / 2.0) * 100))
    return dist, confidence

class SmartAttendanceApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Smart Attendance & Performance Analyzer (R23)")
        self.root.geometry("1280x760")
        self.root.configure(bg="#0f172a")

        self.cap = cv2.VideoCapture(0)
        self.face_cascade = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        )

        self.csv_file = "attendance_log.csv"
        self.init_csv_file()
        self.logged_roll_nos = set()
        self.setup_ui()
        self.update_frame()

    def init_csv_file(self):
        if not os.path.exists(self.csv_file):
            with open(self.csv_file, mode='w', newline='') as f:
                writer = csv.writer(f)
                writer.writerow(['Timestamp', 'RollNo', 'Name', 'Department', 'AttendancePct', 'Status'])

    def setup_ui(self):
        header = tk.Frame(self.root, bg="#1e293b", height=60)
        header.pack(fill=tk.X, side=tk.TOP)

        title_lbl = tk.Label(
            header, 
            text="🎓 SMART ATTENDANCE & PERFORMANCE ANALYZER", 
            font=("Segoe UI", 16, "bold"), 
            fg="#38bdf8", bg="#1e293b"
        )
        title_lbl.pack(side=tk.LEFT, padx=20, pady=12)

        subtitle_lbl = tk.Label(
            header, 
            text="Linear Algebra Vector Recognition • R23 Mid-Exam Analytics", 
            font=("Segoe UI", 10), 
            fg="#94a3b8", bg="#1e293b"
        )
        subtitle_lbl.pack(side=tk.RIGHT, padx=20, pady=15)

        main_container = tk.Frame(self.root, bg="#0f172a")
        main_container.pack(fill=tk.BOTH, expand=True, padx=15, pady=15)

        left_panel = tk.LabelFrame(
            main_container, 
            text=" 📹 Live Facial Recognition Feed ", 
            font=("Segoe UI", 11, "bold"), 
            fg="#38bdf8", bg="#1e293b", bd=2, relief=tk.GROOVE
        )
        left_panel.pack(side=tk.LEFT, fill=tk.BOTH, expand=True, padx=(0, 10))

        self.video_label = tk.Label(left_panel, bg="#000000")
        self.video_label.pack(fill=tk.BOTH, expand=True, padx=10, pady=10)

        btn_frame = tk.Frame(left_panel, bg="#1e293b")
        btn_frame.pack(fill=tk.X, padx=10, pady=(0, 10))

        self.btn_export = tk.Button(
            btn_frame, text="📥 Export CSV Log", font=("Segoe UI", 10, "bold"),
            bg="#0284c7", fg="#ffffff", activebackground="#0369a1",
            command=self.export_csv_alert, relief=tk.FLAT, padx=15, pady=6
        )
        self.btn_export.pack(side=tk.LEFT)

        self.status_bar = tk.Label(
            btn_frame, text="Status: Camera Active & Scanning...", 
            font=("Segoe UI", 9, "italic"), fg="#10b981", bg="#1e293b"
        )
        self.status_bar.pack(side=tk.RIGHT, pady=4)

        right_panel = tk.LabelFrame(
            main_container, 
            text=" 📊 Performance Analytics & Correlation Dashboard ", 
            font=("Segoe UI", 11, "bold"), 
            fg="#38bdf8", bg="#1e293b", bd=2, relief=tk.GROOVE
        )
        right_panel.pack(side=tk.RIGHT, fill=tk.BOTH, expand=True)

        stats_frame = tk.Frame(right_panel, bg="#0f172a")
        stats_frame.pack(fill=tk.X, padx=10, pady=10)

        self.lbl_enrolled = self.create_metric_card(stats_frame, "Enrolled", len(STUDENT_DATABASE), "#0284c7", 0)
        self.lbl_present = self.create_metric_card(stats_frame, "Scanned Today", "0", "#10b981", 1)
        self.lbl_avg_attd = self.create_metric_card(stats_frame, "Avg Attd %", "81.2%", "#f59e0b", 2)

        chart_frame = tk.Frame(right_panel, bg="#1e293b")
        chart_frame.pack(fill=tk.BOTH, expand=True, padx=10, pady=5)
        self.render_embedded_chart(chart_frame)

        log_frame = tk.LabelFrame(
            right_panel, text=" 📝 Live Attendance Audit Log ",
            font=("Segoe UI", 9, "bold"), fg="#cbd5e1", bg="#1e293b"
        )
        log_frame.pack(fill=tk.X, padx=10, pady=(5, 10))

        columns = ("time", "roll", "name", "status")
        self.tree = ttk.Treeview(log_frame, columns=columns, show="headings", height=5)
        self.tree.heading("time", text="Timestamp")
        self.tree.heading("roll", text="Roll No")
        self.tree.heading("name", text="Student Name")
        self.tree.heading("status", text="Status")

        self.tree.column("time", width=120)
        self.tree.column("roll", width=100)
        self.tree.column("name", width=160)
        self.tree.column("status", width=80)
        self.tree.pack(fill=tk.X, expand=True, padx=5, pady=5)

    def create_metric_card(self, parent, label, val, color, col_idx):
        card = tk.Frame(parent, bg="#1e293b", highlightbackground=color, highlightthickness=1)
        card.grid(row=0, column=col_idx, padx=5, sticky="ew")
        parent.grid_columnconfigure(col_idx, weight=1)

        tk.Label(card, text=label.upper(), font=("Segoe UI", 8, "bold"), fg="#94a3b8", bg="#1e293b").pack(pady=(4, 0))
        val_lbl = tk.Label(card, text=str(val), font=("Segoe UI", 13, "bold"), fg=color, bg="#1e293b")
        val_lbl.pack(pady=(0, 4))
        return val_lbl

    def render_embedded_chart(self, parent):
        fig, ax = plt.subplots(figsize=(5, 2.5), dpi=100)
        fig.patch.set_facecolor('#1e293b')
        ax.set_facecolor('#0f172a')

        attd = [s['attendance_pct'] for s in STUDENT_DATABASE]
        marks = [(s['lac'] + s['physics'] + s['ip'] + s['ed'] + s['beee']) for s in STUDENT_DATABASE]

        ax.scatter(attd, marks, color='#38bdf8', s=50, edgecolors='#ffffff', alpha=0.9)
        z = np.polyfit(attd, marks, 1)
        p = np.poly1d(z)
        ax.plot(attd, p(attd), color='#f43f5e', linestyle='--', linewidth=1.5, label='Trend Line')

        ax.set_title("Attendance % vs Academic Total Marks", color='#f8fafc', fontsize=9, fontweight='bold')
        ax.set_xlabel("Attendance %", color='#94a3b8', fontsize=8)
        ax.set_ylabel("Total Marks (out of 375)", color='#94a3b8', fontsize=8)
        ax.tick_params(colors='#94a3b8', labelsize=7)
        ax.grid(True, color='#334155', linestyle=':', alpha=0.6)
        
        fig.tight_layout()

        canvas = FigureCanvasTkAgg(fig, master=parent)
        canvas.draw()
        canvas.get_tk_widget().pack(fill=tk.BOTH, expand=True)

    def update_frame(self):
        ret, frame = self.cap.read()
        if ret:
            frame = cv2.flip(frame, 1)
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

            faces = self.face_cascade.detectMultiScale(
                gray, scaleFactor=1.1, minNeighbors=5, minSize=(80, 80)
            )

            for (x, y, w, h) in faces:
                mock_scan_vec = [0.12, 0.44, -0.21, 0.86, 0.33, -0.10, 0.75, 0.06]
                matched_student = None
                best_confidence = 0.0

                for student in STUDENT_DATABASE:
                    dist, conf = euclidean_distance(mock_scan_vec, student['vector'])
                    if conf > 85.0 and conf > best_confidence:
                        best_confidence = conf
                        matched_student = student

                if matched_student:
                    name = matched_student['name']
                    roll = matched_student['rollNo']
                    color = (0, 255, 0)
                    label_str = f"{name} ({best_confidence:.1f}%)"

                    if roll not in self.logged_roll_nos:
                        self.log_attendance(matched_student)
                else:
                    color = (0, 0, 255)
                    label_str = "Unknown Face"

                cv2.rectangle(frame, (x, y), (x + w, y + h), color, 2)
                cv2.rectangle(frame, (x, y - 25), (x + w, y), color, cv2.FILLED)
                cv2.putText(frame, label_str, (x + 5, y - 7), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)

            cv2_image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            pil_image = Image.fromarray(cv2_image)
            pil_image = pil_image.resize((620, 440), Image.Resampling.LANCZOS)
            imgtk = ImageTk.PhotoImage(image=pil_image)

            self.video_label.imgtk = imgtk
            self.video_label.configure(image=imgtk)

        self.root.after(10, self.update_frame)

    def log_attendance(self, student):
        self.logged_roll_nos.add(student['rollNo'])
        timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        with open(self.csv_file, mode='a', newline='') as f:
            writer = csv.writer(f)
            writer.writerow([timestamp, student['rollNo'], student['name'], student['dept'], student['attendance_pct'], 'Present'])

        self.tree.insert("", 0, values=(timestamp[11:], student['rollNo'], student['name'], "Present"))
        self.lbl_present.config(text=str(len(self.logged_roll_nos)))
        self.status_bar.config(text=f"Last Recorded: {student['name']} ({student['rollNo']})", fg="#10b981")

    def export_csv_alert(self):
        messagebox.showinfo("Export Successful", f"Attendance log saved to:\\n{os.path.abspath(self.csv_file)}")

    def __del__(self):
        if self.cap.isOpened():
            self.cap.release()

if __name__ == "__main__":
    root = tk.Tk()
    app = SmartAttendanceApp(root)
    root.mainloop()
`
  );

  // VS Code config folder
  const vscodeFolder = zip.folder('.vscode');
  if (vscodeFolder) {
    vscodeFolder.file(
      'launch.json',
      JSON.stringify(
        {
          version: '0.2.0',
          configurations: [
            {
              type: 'node',
              request: 'launch',
              name: 'Run Dev Server (VS Code Debugger)',
              runtimeExecutable: 'npm',
              runtimeArgs: ['run', 'dev'],
              port: 9229,
              console: 'integratedTerminal',
              internalConsoleOptions: 'neverOpen'
            },
            {
              name: 'Run Python Desktop GUI (Tkinter)',
              type: 'python',
              request: 'launch',
              program: '${workspaceFolder}/project17_gui.py',
              console: 'integratedTerminal'
            }
          ]
        },
        null,
        2
      )
    );

    vscodeFolder.file(
      'tasks.json',
      JSON.stringify(
        {
          version: '2.0.0',
          tasks: [
            {
              type: 'npm',
              script: 'dev',
              group: {
                kind: 'build',
                isDefault: true
              },
              problemMatcher: [],
              label: 'npm: dev (Start Web App)'
            },
            {
              type: 'npm',
              script: 'build',
              group: 'build',
              problemMatcher: [],
              label: 'npm: build'
            },
            {
              type: 'npm',
              script: 'lint',
              problemMatcher: ['$tsc'],
              label: 'npm: lint'
            }
          ]
        },
        null,
        2
      )
    );

    vscodeFolder.file(
      'settings.json',
      JSON.stringify(
        {
          'typescript.tsdk': 'node_modules/typescript/lib',
          'editor.formatOnSave': true,
          'editor.defaultFormatter': 'vscode.typescript-language-features',
          'files.associations': {
            '*.css': 'tailwindcss'
          }
        },
        null,
        2
      )
    );
  }

  // Generate ZIP blob and trigger browser download
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Project17_SmartAttendance_SourceFolder.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
