const sectionLinks = [
  { label: 'Users', href: '/#users' },
  { label: 'Centers', href: '/#centers' },
  { label: 'Students', href: '/#students' },
  { label: 'Mentors', href: '/#mentors' },
  { label: 'Teachers', href: '/#teachers' },
  { label: 'Parents', href: '/#parents' },
]

function Navbar() {
  return (
    <header className="topbar px-3 px-lg-4 py-2">
      <div className="topbar-inner">
        <nav className="section-nav" aria-label="Dashboard sections">
          {sectionLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
