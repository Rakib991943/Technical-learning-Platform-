export default function Stats() {
  return (
    <div className="bg-white py-16 text-center w-11/12 mx-auto">
      <p className="text-green-500 mb-3">About Us</p>

      <h2 className="text-2xl font-semibold max-w-2xl mx-auto">
        We are passionate about empowering learners worldwide with high-quality education.
      </h2>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
        
        <div>
          <h1 className="text-3xl font-bold">25+</h1>
          <p className="text-gray-500">Years Experience</p>
        </div>

        <div>
          <h1 className="text-3xl font-bold">56k</h1>
          <p className="text-gray-500">Students Enrolled</p>
        </div>

        <div>
          <h1 className="text-3xl font-bold">170+</h1>
          <p className="text-gray-500">Expert Teachers</p>
        </div>

      </div>
    </div>
  );
}