# Linear Algebra Visualized

## 📘 Linear Algebra Visualized

A web application that helps learners visualize linear algebra
concepts&mdash;for intuitive understanding and general enjoyment.

---

## Progress Demo Video (Project Check-In #2)

A current demonstration of the application and team progress can be found here.
TODO: Make video and link here.

---

## 👥 Group Members / Contributors

| Name | Role | GitHub Username |
|------|------|-----------------|
| Talon | Product Manager / Graphics | @talon-svc |
| Isaac | UI/UX Designer / HTML and CSS | @i-peebles |
| Wesley | Operations Engineer / Architecture and State Management | @mistermeddler |
| Arlen | Project Coordinator / Core Logic and QA | @arlenhills |

---

## 🧭 Brief Background About the Project

**Linear algebra is hard.** It makes strange new connections between algebraic
and geometric concepts that many college students (ourselves included) find
difficult to understand. We firmly believe that visual interaction with
mathematical objects is a great way to gain intuition for them. Inspired by
3Blue1Brown and https://shad.io/MatVis/, this project will build on existing
visualizations by adding direct matrix input, smooth animations, and
transformation sequences. By interacting with the graph, students can build
intuition for linear algebra and gain confidence as they continue learning.

---

## ⚙️ Current Features

- Three 2x2 matrix input boxes for specifying linear transformations.
- A coordinate plane that visualizes the selected matrix and updates as you
  type.
- Color-coded matrices (orange, blue, reddish purple) whose colors match the transformed grid lines.
- Draggable basis vectors that provide an alternative visual input method.
- An animate button that smoothly plays out the three linear transformations in
  sequence, showing how they combine and affect each other.
- Display settings to show the transformation's determinant and eigenvectors.
- An input setting to snap the draggable basis vectors to the gridlines for
  easy, precise input.

---

## 🧩 Planned Features / Future Work

### Core Features (MVP)

The following features will be delivered by the end of the quarter.

- **Matrix Input**
  - An interface for the user to enter integers and decimal numbers into one or
    more 2x2 matrices to represent a linear transformation.
- **Coordinate Plane Visualization**
  - A coordinate plane to represent the transformation denoted by the matrix
    input, with draggable basis vectors providing an alternative input to number
    entry.
- **Grid Animation**
  - An “Animate” button that shows the given linear transformations smoothly
    applied one by one, with settings to show the transformation’s determinant
    and eigenvectors throughout the animation.

### Stretch Goals

The following features would enhance the application but may not be achieved
within the quarter.

- **Gauss-Jordan Elimination Demonstration**
- **Pleasant Sounds and Animations**
- **Additional Animated Interfaces**
- **Three-Dimensional Matrices**
- **Lesson Interface**

---

## 📅 Week-by-Week Plan


| **Week** | **Milestone / Deliverables** | **Owners** | **Evidence** |
|----------|------------------------------|------------|--------------|
| Oct 19–25 | Establish communication, set up the environment, and begin design. | Team | [#1], [#15] |
| Oct 26–Nov 1 | Lay out HTML, set up matrix input, and prototype the coordinate plane. | Isaac, Arlen, Talon | [#8], [#12], [#10] |
| Nov 2–8 | Finish matrix input and coordinate plane rendering. | Arlen, Talon | [#26], [#17], [#24] |
| Nov 9–15 | Add coordinate-plane transformation behavior and connect it to matrix input. | Wesley, Talon | [#19] |
| Nov 16–22 | Add draggable basis vectors and begin multiple-matrix input support. | Wesley, Arlen, Talon | [#34], [#25] |
| Nov 23–29 | Add Animate controls, determinant and eigenvector rendering, and sequential animation of multiple matrices to complete the MVP. Begin stretch goals if ahead. | Isaac, Talon | [#39], [#27], [#38], [#50] |
| Nov 30–Dec 6 | Finish stretch work as time allows, resolve remaining issues, test deployment, complete documentation, deploy, and submit. | Wesley, Arlen | \[Future\] |
| Dec 7–10 | Reserve time for unforeseen submission issues. | Team | \[Future\] |

[#1]: https://github.com/CS301-F26/Linear-Algebra-Visualized/issues/1
[#15]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/15

[#8]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/8
[#12]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/12
[#10]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/10

[#17]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/17
[#26]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/26
[#24]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/24

[#19]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/19

[#34]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/34
[#25]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/25

[#39]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/39
[#27]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/27
[#38]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/38
[#50]: https://github.com/CS301-F26/Linear-Algebra-Visualized/pull/50

---

## 🧠 Definition of Done (DoD)

A feature is **done** when:

- Code is reviewed by two members and merged into `main`.
- The feature can be demonstrated without breaking existing functionality.
- All automated tests pass.
- Related documentation, including this README, is up to date.

---

## 💻 How to Run

### Deployed Application

The application is not yet deployed. It will be deployed via a GitHub Pages link
when it is ready.

### Local Setup

To run the project locally, follow the instructions below.

#### Installations

- Install Git to get a local copy of the project.
  - Verify the installation with `git --version`.
- Install Node.js (with npm) to get development dependencies.
  - Verify the installation with `npm --version`.
- Install Visual Studio Code to enhance your development environment.
- Install software to run a local web server. Options include:
  - Visual Studio Code's Integrated Browser.
  - The Live Server extension for Visual Studio Code.
  - Various npm or Python packages.

#### Setup

- Clone this Git repository with
  `git clone https://github.com/CS301-F26/Linear-Algebra-Visualized.git` or its
  SSH counterpart.
- Open the project directory in Visual Studio Code or your environment of
  choice.
- Run `npm install` to install development dependencies.
- Serve the web page locally with your tool of choice.
- Open the web server link in a browser.

### Running Tests

Unit tests are run with `npm test`, Node.js's built-in testing framework.
