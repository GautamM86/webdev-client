import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h2>Gautam Mahajan</h2>
      <p>CS5610 Section 02</p>
      <a id="wd-github" href="https://github.com/GautamM86/webdev-client">
        My GitHub Repository
      </a>
      <br />
      <a id="wd-server-github" href="https://github.com/GautamM86/webdev-server">
        My Node Server GitHub Repository
      </a>
      <br />
      <a id="wd-server-url" href="https://webdev-server-ch6-u7ji.onrender.com">
        My Node Server on Render
      </a>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5</Link>
        </li>
        <li>
          <Link href="/labs/lab6" id="wd-lab6-link">
            Lab 6
          </Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
    </div>
  );
}