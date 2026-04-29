import { FaBookOpen, FaClock, FaLightbulb } from "react-icons/fa";

export function LearningTips() {
  return (
    <section className="py-16 bg-base-100">
      <div className="max-w-7xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold text-center mb-10">
          📘 Learning Tips
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="card bg-base-200 shadow-md hover:shadow-xl transition">
            <div className="card-body text-center">
              <FaBookOpen className="text-4xl text-orange-500 mx-auto" />
              <h3 className="text-xl font-semibold mt-4">
                Study Techniques
              </h3>
              <p className="text-sm mt-2">
                Learn effective methods like active recall and spaced repetition
                to improve your learning speed.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card bg-base-200 shadow-md hover:shadow-xl transition">
            <div className="card-body text-center">
              <FaClock className="text-4xl text-orange-500 mx-auto" />
              <h3 className="text-xl font-semibold mt-4">
                Time Management
              </h3>
              <p className="text-sm mt-2">
                Organize your daily schedule and focus on high-priority tasks
                to maximize productivity.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="card bg-base-200 shadow-md hover:shadow-xl transition">
            <div className="card-body text-center">
              <FaLightbulb className="text-4xl text-orange-500 mx-auto" />
              <h3 className="text-xl font-semibold mt-4">
                Smart Learning
              </h3>
              <p className="text-sm mt-2">
                Use online resources, practice regularly, and track your progress
                for better results.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}