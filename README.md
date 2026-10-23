# Linear Algebra Visualized

## 📘 Project Name


Linear Algebra Visualized

---

## 👥 Group Members / Contributors


| Name | Role | GitHub Username |
|------|------|-----------------|
| Talon | Product Manager / Graphics | talon-svc |
| Isaac | UI/UX Designer / HTML and CSS | i-peebles |
| Wesley | Operations Engineer / Architecture and State Management | mistermedler |
| Arlen | Project Coordinator / Core Logic and QA | arlenhills |

- **Talon:** Prioritize requirements and features; implement the Canvas coordinate
  plane and transformation animations.
- **Isaac:** Design layout and user flow; implement HTML/CSS and coordinate
  interfaces with core logic.
- **Wesley:** Manage development tools, the PR workflow, and deployment; maintain
  application architecture and consistent state.
- **Arlen:** Coordinate meetings, GitHub Issues, and project assignments; implement
  and validate core logic, including input validation.

Each project task will have a GitHub Issue with an assigned owner. Weekly Discord
discussions will cover progress, expectations, and blockers.

---

## 🧭 Brief Background About the Project


Linear algebra is hard. It’s a branch of mathematics that challenges even the most
basic mathematical assumptions, making strange new connections between algebraic and
geometric concepts. Unfortunately, those connections are notorious among college
students (ourselves included) for being difficult to understand. We firmly believe that visual
interaction with mathematical objects is a great way to gain an intuition for them. Existing
digital visualizations have helped us immensely in understanding these concepts, and
studies have shown that visualization has a baseline positive impact on math education.

Fortunately, others have already made good progress toward this goal. This project
was largely inspired by a YouTube channel called 3Blue1Brown, whose author has made
great visualizations of many of these concepts. The goal is to create similar animations but with
added interactivity. The author of https://shad.io/MatVis/ has created interactive, animated
linear transformations, helping to visualize determinants and eigenvectors. The base of this
project will have very similar functionality but will build on it by adding direct matrix input,
smooth animations, and transformation sequences. By interacting with the graph, students can build intuition for linear algebra and gain confidence as they continue learning.

---

## ⚙️ Current Features

- Currently in the design stage


---

## 🧩 Planned Features / Future Work

### Core Features (MVP)

The following features will be delivered by the end of the quarter.

- **Hosted Web Page**
  - A basic user interface with buttons, number entry, and mouse input.
  - A web page hosted and publicly accessible through GitHub Pages.
- **Matrix Input**
  - An interface for the user to enter integers and decimal numbers into a 2x2
    matrix to represent a linear transformation.
  - Support for multiple input matrices, able to be animated in succession.
- **Coordinate Plane Visualization**
  - A coordinate plane to represent the transformation denoted by the matrix
    input.
  - Intuitively draggable basis vectors, providing an alternative input to number
    entry.
- **Grid Animation**
  - An “Animate” button that shows the given linear transformations smoothly
    applied one by one.
  - Settings to show the transformation’s determinant and eigenvectors
    throughout the animation.

### Stretch Goals

The following features would enhance the application but may not be achieved within the
quarter.

- **Gauss-Jordan Elimination**
  - A separate but similar interface to the Playground featuring a single matrix
    input with an “Invert” button. This will generate and apply the elementary
    transformations necessary to invert the matrix.
  - The elementary transformations will be applied in sequence, showing how
    each one affects the final result.
  - A 2x1 vector can be optionally specified which, in combination with the
    matrix, represents a linear system of two equations. The vector will be visibly
    transformed, and its final location will be the solution to the system of
    equations.
- **Pleasant Sounds and Animations**
  - A visually appealing user interface with soft colors, light and dark mode, and
    a highly responsive interactive experience.
  - Mellow sounds which play throughout user interactions such as button clicks
    and animations.
- **Additional Animated Interfaces**
  - In addition to the Gauss-Jordan Elimination interface, further custom
    animations show concepts such as:
    - The matrix multiplication algorithm.
    - The determinant algorithm.
    - Dot products.
- **Three-Dimensional Matrices**
  - Matrix, graph, and animation support for both two- and three-dimensional
    linear transformations, providing valuable geometric intuition.
- **Lesson Interface**
  - An additional interface which uses the existing graphing tools to animate
    introductory linear algebra lessons.
  - Intuitive animations and interactive examples of basic concepts like vector
    operations would provide an accessible introduction to the topic.

---

## 📅 Week-by-Week Plan


| **Week** | **Milestone / Deliverables** | **Owners** | **Evidence (PRs/Links/Demos)** |
|-----------|------------------------------|-------------|--------------------------------|
| Oct 19–25 | Submit revised proposal; establish communication, set up the environment, and begin design. Project Check-In #1 due Oct 23. | Team | Pending |
| Oct 26–Nov 1 | Lay out HTML, set up matrix input, and prototype the coordinate plane. Check-in meeting with Don on Oct 28. | Team | Pending |
| Nov 2–8 | Matrix Input milestone: finish matrix input and coordinate plane rendering. | Team | Pending |
| Nov 9–15 | Add coordinate-plane transformation behavior and connect it to matrix input. Project Check-In #2 due Nov 13. | Team | Pending |
| Nov 16–22 | Coordinate Plane Visualization milestone: add draggable basis vectors and begin multiple-matrix input support. Check-in meeting with Don. | Team | Pending |
| Nov 23–29 | Add Animate controls, determinant and eigenvector rendering, and sequential animation of multiple matrices; planned MVP completion. Begin stretch goals if ahead. | Team | Pending |
| Nov 30–Dec 6 | Finish stretch work as time allows, resolve remaining issues, test deployment, complete documentation, deploy, and submit. | Team | Pending |
| Dec 7–10 | Reserve time for unforeseen submission issues. Final project due Dec 10. | Team | Pending |


---

## 🧠 Definition of Done (DoD)
A feature is **done** when:
- Code is reviewed and merged into `main`
- Has been reviewed by two members
- Relevant tests pass
- The feature can be demonstrated without breaking existing functionality
- Related documentation, including this README, is up to date

---

## 💻 How to Run


The application will be publicly accessible through GitHub Pages. The deployment
link and local setup commands will be added when available.


### 1. Clone Repository
```bash
git clone https://github.com/CS301-F26/Linear-Algebra-Visualized.git
cd Linear-Algebra-Visualized
```

### 2. Backend Setup
No backend setup is required.

### 3. Frontend Setup
The application will use HTML, CSS, and vanilla JavaScript, with Math.js for matrix
computations and the HTML Canvas API for rendering and animation. Three.js will
only be considered if the three-dimensional transformation stretch goal is
pursued. Local install and start commands have not yet been specified.
