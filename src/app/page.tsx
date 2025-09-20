"use client";

const Home = () => {
  return (
    <section className="space-y-10">
      {/* Header Section */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-blue-500">Rizwan Hassan</h1>
        <p className="text-lg text-gray-600">
          Web Developer | React | Next.js | Tailwind CSS
        </p>
      </div>

      {/* Profile + Summary */}
      <div className="bg-white shadow-md p-6 rounded-lg">
        <h2 className="text-2xl font-semibold border-b pb-2">Profile</h2>
        <p className="mt-3 text-gray-700">
          Enthusiastic and detail-oriented full stack developer with experience
          in building modern, responsive, and scalable web applications.
          Passionate about delivering clean code and intuitive user interfaces.
        </p>
      </div>

      {/* Experience Section */}
      <div className="bg-white shadow-md p-6 rounded-lg">
        <h2 className="text-2xl font-semibold border-b pb-2">Experience</h2>
        <div className="mt-4 space-y-4">
          <div>
            <h3 className="font-bold">Frontend Developer – ABC Company</h3>
            <p className="text-sm text-gray-500">2021 - Present</p>
            <p className="text-gray-700">
              Building responsive React and Next.js applications with Tailwind
              CSS, improving performance by 30%.
            </p>
          </div>
          <div>
            <h3 className="font-bold">Web Developer – XYZ Solutions</h3>
            <p className="text-sm text-gray-500">2019 - 2021</p>
            <p className="text-gray-700">
              Developed and maintained multiple client websites and dashboards.
            </p>
          </div>
        </div>
      </div>

      {/* Education Section */}
      <div className="bg-white shadow-md p-6 rounded-lg">
        <h2 className="text-2xl font-semibold border-b pb-2">Education</h2>
        <div className="mt-4">
          <h3 className="font-bold">BS Computer Science</h3>
          <p className="text-sm text-gray-500">University of Technology, 2015 - 2019</p>
        </div>
      </div>

      {/* Skills Section */}
      <div className="bg-white shadow-md p-6 rounded-lg">
        <h2 className="text-2xl font-semibold border-b pb-2">Skills</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4">
          <li className="bg-gray-100 px-3 py-2 rounded">React</li>
          <li className="bg-gray-100 px-3 py-2 rounded">Next.js</li>
          <li className="bg-gray-100 px-3 py-2 rounded">TypeScript</li>
          <li className="bg-gray-100 px-3 py-2 rounded">Tailwind CSS</li>
          <li className="bg-gray-100 px-3 py-2 rounded">Node.js</li>
          <li className="bg-gray-100 px-3 py-2 rounded">Git</li>
        </ul>
      </div>
    </section>
  );
};

export default Home;
