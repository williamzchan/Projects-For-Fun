import { Link, useMatch, useResolvedPath } from "react-router-dom"

export default function Navbar() {
  return (
    <nav className="nav">
      <Link to="/" className="site-title">
        Sandbox
      </Link>
      <ul>
        <CustomLink to="/about">About</CustomLink>
        <CustomLink to="/calculator">Calculator</CustomLink>
        <CustomLink to="/todolist">To-do-list</CustomLink>
        <CustomLink to="/pokemons">Pokemon</CustomLink>
        <CustomLink to="/login">Login</CustomLink>
        <CustomLink to="/momentum">Momentum</CustomLink>
      </ul>
    </nav>
  )
}

function CustomLink({ to, children, ...props }) {
  const resolvedPath = useResolvedPath(to)
  const isActive = useMatch({ path: resolvedPath.pathname, end: true })

  return (
    <li className={isActive ? "active" : ""}>
      <Link to={to} {...props}>
        {children}
      </Link>
    </li>
  )
}