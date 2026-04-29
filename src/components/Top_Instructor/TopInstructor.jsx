import Image from "next/image";

const instructors = [
  {
    name: "John Doe",
    title: "Web Development",
    image: "/instructor1.jpg",
  },
  {
    name: "Sarah Khan",
    title: "UI/UX Design",
    image: "/instructor2.jpg",
  },
  {
    name: "David Smith",
    title: "Digital Marketing",
    image: "/instructor3.jpg",
  },
  {
    name: "Ayesha Rahman",
    title: "Data Science",
    image: "/instructor4.jpg",
  },
];

export function TopInstructors() {
  return (
    <section className="py-16 bg-base-200">
      <div className="max-w-7xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold text-center mb-10">
          🏆 Top Instructors
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map((inst, index) => (
            <div key={index} className="card bg-base-100 shadow-md hover:shadow-xl transition">
              
              <figure className="px-6 pt-6">
                <Image
                  src={inst.image}
                  alt={inst.name}
                  width={100}
                  height={100}
                  className="rounded-full object-cover"
                />
              </figure>

              <div className="card-body text-center">
                <h3 className="font-semibold text-lg">{inst.name}</h3>
                <p className="text-sm text-gray-500">{inst.title}</p>

                <button className="btn btn-sm btn-outline mt-3">
                  View Profile
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}