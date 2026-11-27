# Linear Algebra Visualized

## 📘 Linear Algebra Visualized

A webapp for helping learners visualize linear algebra operations for improving intuitive understanding and general enjoyment.

---

## 👥 Group Members / Contributors


| Name | Role | GitHub Username |
|------|------|-----------------|
| Talon | Product Manager / Graphics | talon-svc |
| Isaac | UI/UX Designer / HTML and CSS | i-peebles |
| Wesley | Operations Engineer / Architecture and State Management | mistermeddler |
| Arlen | Project Coordinator / Core Logic and QA | arlenhills |


---

## 🧭 Brief Background About the Project

**Linear algebra is hard.** It makes strange new connections between algebraic and geometric concepts that many college students (ourselves included) find difficult to understand. We firmly believe that visual interaction with mathematical objects is a great way to gain intuition for them. Inspired by 3Blue1Brown and https://shad.io/MatVis/, this project will build on existing visualizations by adding direct matrix input, smooth animations, and transformation sequences. By interacting with the graph, students can build intuition for linear algebra and gain confidence as they continue learning.

---

## ⚙️ Current Features

- A coordinate plane that can render any 2x2 basis matrix, including its
  determinant and eigenvectors, with intuitively draggable basis vectors.
- Multiple 2x2 matrix text inputs that sync with the grid as you type.
- Color-coded matrices (orange, blue, reddish purple) whose colors match the transformed grid lines, with animation lines that transition from orange to green to vermillion in Oklab.
- A progress bar above the animation controls that tracks the animation, with a short pause between transformations.
- An animation zoom that adjusts the grid to keep the basis vectors visible, settling back in at the end.


---

## 🧩 Planned Features / Future Work

### Core Features (MVP)

The following features will be delivered by the end of the quarter.

- **Matrix Input**
  - An interface for the user to enter integers and decimal numbers into one or more 2x2 matrices to represent a linear transformation.
- **Coordinate Plane Visualization**
  - A coordinate plane to represent the transformation denoted by the matrix input, with draggable basis vectors providing an alternative input to number entry.
- **Grid Animation**
  - An “Animate” button that shows the given linear transformations smoothly applied one by one, with settings to show the transformation’s determinant and eigenvectors throughout the animation.

### Stretch Goals

The following features would enhance the application but may not be achieved within the
quarter.

- **Gauss-Jordan Elimination Demonstration**

- **Pleasant Sounds and Animations**

- **Additional Animated Interfaces**

- **Three-Dimensional Matrices**

- **Lesson Interface**

---

## 📅 Week-by-Week Plan


| **Week** | **Milestone / Deliverables** | **Owners** | **Evidence (PRs/Links/Demos)** |
|-----------|------------------------------|-------------|--------------------------------|
| Oct 19–25 | Establish communication, set up the environment, and begin design. | Team | Pending |
| Oct 26–Nov 1 | Lay out HTML, set up matrix input, and prototype the coordinate plane. | Isaac, Arlen, Talon | Pending |
| Nov 2–8 | Finish matrix input and coordinate plane rendering. | Arlen, Talon | Pending |
| Nov 9–15 | Add coordinate-plane transformation behavior and connect it to matrix input. | Wesley, Talon | Pending |
| Nov 16–22 | Add draggable basis vectors and begin multiple-matrix input support. | Wesley, Arlen, Talon | Pending |
| Nov 23–29 | Add Animate controls, determinant and eigenvector rendering, and sequential animation of multiple matrices to complete the MVP. Begin stretch goals if ahead. | Isaac, Talon | Pending |
| Nov 30–Dec 6 | Finish stretch work as time allows, resolve remaining issues, test deployment, complete documentation, deploy, and submit. | Wesley, Arlen | Pending |
| Dec 7–10 | Reserve time for unforeseen submission issues. | Team | Pending |


---

## 🧠 Definition of Done (DoD)
A feature is **done** when:
- Code is reviewed by two members and merged into `main`
- Has been reviewed by two members
- Relevant tests pass
- The feature can be demonstrated without breaking existing functionality
- Related documentation, including this README, is up to date

---

## 💻 How to Run

### Remote access during demo period.

The application will be publicly accessible through GitHub Pages. A link will be
available when the project is deployed.

### Local Setup (Planned -Subject to change)

The planned process for running the application locally is outlined below. Exact
commands and the entry page will be confirmed once development begins.

1. Install Node.js and npm.
2. Clone this repository or download and extract its source files.
3. Open the project folder in VS Code or your preferred editor.
4. Run `npm install` from the project folder to install dependencies once the
   project's package setup is available.
5. Serve the project using VS Code Live Server or another local web server.
6. Open the local URL provided by the server in your browser.

### Running Tests

Tests use Node's built-in test runner. Test files go in 'tests/' and are named '*.test.js'.

```
npm test
```
