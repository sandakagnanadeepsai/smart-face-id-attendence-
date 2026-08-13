# Smart Attendance & Performance Analyzer (R23 Academic Alignment)

A full-stack academic web application and Python OpenCV/Tkinter desktop GUI for automated attendance tracking, vector matching, and student performance correlation analytics.

---

## 🚀 Running in VS Code (Visual Studio Code)

### Option 1: Running the React & Express Web Application

1. **Open the project folder** in VS Code (`File` > `Open Folder...`).
2. **Open Integrated Terminal** in VS Code (`Ctrl + ~` or `Terminal` > `New Terminal`).
3. **Install Dependencies** (if not already installed):
   ```bash
   npm install
   ```
4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
5. **Open Preview**:
   Navigate to `http://localhost:3000` in your web browser.

---

### Option 2: Running via VS Code Launch Configurations (Debugging)

Press `F5` or go to the **Run and Debug** tab in VS Code sidebar (`Ctrl + Shift + D`):
- Select **"Run Dev Server (VS Code Debugger)"** and press **Play (F5)** to start the web app.
- Select **"Run Python Desktop GUI (Tkinter)"** and press **Play (F5)** to launch the Python camera application.

---

### Option 3: Running the Python Desktop Application (`project17_gui.py`)

1. Ensure Python 3 is installed on your computer.
2. Install Python package dependencies:
   ```bash
   pip install opencv-python pillow pandas matplotlib numpy
   ```
3. Run the desktop application:
   ```bash
   python project17_gui.py
   ```

---

## 🛠 Project Structure

- `src/App.tsx`: Main React application container.
- `src/components/ProjectPresentationView.tsx`: Interactive documentation tab with category buttons and rich hover tooltips.
- `src/data/mockData.ts`: Student database, marks, vectors, attendance logs, and Gemini prompt data.
- `project17_gui.py`: Standalone Python 3 OpenCV & Tkinter desktop GUI app.
- `.vscode/`: Workspace settings, launch configurations, and build tasks.
