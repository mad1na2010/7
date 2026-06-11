export default function About() {
  return (
    <div className="min-h-screen px-10 py-16 bg-white">
      <h1 className="text-4xl font-bold mb-8">About</h1>

      <p className="text-gray-600 max-w-3xl leading-relaxed mb-10">
        I specialize in building modern frontend applications with focus on performance, usability and clean design systems. I enjoy solving complex UI problems and creating intuitive user experiences.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-xl font-semibold mb-4">Core Skills</h2>
          <ul className="space-y-2 text-gray-600">
            <li>React & Component Design</li>
            <li>JavaScript (ES6+)</li>
            <li>Responsive UI Design</li>
            <li>State Management</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Workflow</h2>
          <ul className="space-y-2 text-gray-600">
            <li>Planning & Structuring</li>
            <li>Component Development</li>
            <li>Testing & Optimization</li>
            <li>Deployment</li>
          </ul>
        </div>
      </div>
    </div>
  );
}