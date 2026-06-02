import { useState, useEffect } from "react";

export default function App() {

  const [submitted, setSubmitted] = useState(false);

  const [reports, setReports] = useState([]);

  const [selectedFiles, setSelectedFiles] = useState([]);

const [searchTerm, setSearchTerm] = useState("");

const [categoryFilter, setCategoryFilter] =
  useState("All");

const [priorityFilter, setPriorityFilter] =
  useState("All");

const [darkMode, setDarkMode] =
  useState(false);

  const [formData, setFormData] = useState({
    title: "",
    category: "General Issue",
    description: "",
    location: "",
    date: "",
    time: "",
    anonymous: true,
    name: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    const savedReports = localStorage.getItem("civicReports");

    if (savedReports) {
      setReports(JSON.parse(savedReports));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    setSelectedFiles(files);
  };

  const getPriority = (category) => {

  switch (category) {

    case "Emergency":
      return "Emergency";

    case "Smuggling Activity":
    case "Suspicious Crime":
      return "High";

    case "Public Safety":
    case "Corruption":
      return "Medium";

    default:
      return "Low";
  }
};

const getAIScore = (category) => {

  switch (category) {

    case "Emergency":
      return 100;

    case "Smuggling Activity":
    case "Suspicious Crime":
      return 90;

    case "Corruption":
      return 75;

    case "Public Safety":
      return 60;

    default:
      return 40;
  }
};
  const handleSubmit = (e) => {

    e.preventDefault();

const newReport = {

  ...formData,

  id: Date.now(),

  reportId:
    "CIV-" +
    Math.floor(
      100000 +
      Math.random() * 900000
    ),

  aiScore:
    getAIScore(
      formData.category
    ),

  status:
    "Pending Review",

  priority:
    getPriority(
      formData.category
    ),

  proofs:
    selectedFiles.length > 0
      ? selectedFiles.map(
          (file) => file.name
        )
      : [
          "No Evidence Uploaded",
        ],
};

    const updatedReports = [...reports, newReport];

    setReports(updatedReports);

    localStorage.setItem(
      "civicReports",
      JSON.stringify(updatedReports)
    );

    setSubmitted(true);

    setSelectedFiles([]);

    setFormData({
      title: "",
      category: "General Issue",
      description: "",
      location: "",
      date: "",
      time: "",
      anonymous: true,
      name: "",
      phone: "",
      email: "",
    });
  };
  const exportCSV = () => {

  const rows = [

    [
      "Report ID",
      "Title",
      "Category",
      "Priority",
      "AI Score",
      "Location",
    ],

    ...reports.map((r) => [

      r.reportId,
      r.title,
      r.category,
      r.priority,
      r.aiScore,
      r.location,

    ]),

  ];

  const csvContent = rows
    .map((e) => e.join(","))
    .join("\n");

  const blob = new Blob(
    [csvContent],
    {
      type: "text/csv",
    }
  );

  const url =
    URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href = url;

  link.download =
    "civic_reports.csv";

  link.click();
};

  return (

    <div
  className={
    darkMode
      ? "min-h-screen bg-gray-900 text-white p-6"
      : "min-h-screen bg-gray-100 p-6"
  }
>

      <div
  className={
    darkMode
      ? "max-w-7xl mx-auto bg-gray-800 text-white rounded-3xl shadow-2xl p-8"
      : "max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl p-8"
  }
>

        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold mb-3">
            Civic AI
          </h1>
          <div className="mt-4">
  <button
    onClick={() =>
      setDarkMode(!darkMode)
    }
    className="bg-blue-600 text-white px-5 py-2 rounded-xl"
  >
    {darkMode
      ? "Light Mode"
      : "Dark Mode"}
  </button>
</div>

          <p className="text-xl text-gray-600">
            AI-Powered Public Safety & Civic Reporting Platform
          </p>

        </div>

        {submitted && (
          <div className="bg-green-100 border border-green-300 text-green-700 p-5 rounded-2xl mb-8">
            Report submitted successfully for administrative review.
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="grid lg:grid-cols-2 gap-8">

            <div
  className={
    darkMode
      ? "bg-gray-700 rounded-3xl p-7"
      : "bg-gray-50 rounded-3xl p-7"
  }
>

              <h2 className="text-3xl font-bold mb-6">
                Incident Information
              </h2>

              <div className="space-y-5">

                <div>
                  <label className="block font-semibold mb-2">
                    Report Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter report title"
                    className="w-full border rounded-2xl p-4"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Incident Category
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full border rounded-2xl p-4"
                  >
                    <option>General Issue</option>
<option>Road Damage</option>
<option>Water Issue</option>
<option>Electricity Problem</option>
<option>Public Safety</option>
<option>Corruption</option>
<option>Emergency</option>
<option>Smuggling Activity</option>
<option>Suspicious Crime</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Detailed Description
                  </label>

                  <textarea
                    rows="6"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Provide complete details regarding the incident or public issue"
                    className="w-full border rounded-2xl p-4"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Incident Location
                  </label>

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter incident location"
                    className="w-full border rounded-2xl p-4"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">

                  <div>
                    <label className="block font-semibold mb-2">
                      Date
                    </label>

                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full border rounded-2xl p-4"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Time
                    </label>

                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full border rounded-2xl p-4"
                    />
                  </div>

                </div>

              </div>

            </div>

            <div className="bg-gray-50 rounded-3xl p-7">

              <h2 className="text-3xl font-bold mb-6">
                Reporter & Evidence
              </h2>

              <div className="space-y-5">

                <div className="bg-white border rounded-2xl p-5 flex items-center gap-4">

                  <input
                    type="checkbox"
                    name="anonymous"
                    checked={formData.anonymous}
                    onChange={handleChange}
                  />

                  <label className="font-semibold">
                    Submit Report Anonymously
                  </label>

                </div>

                {!formData.anonymous && (
                  <div className="space-y-4">

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className="w-full border rounded-2xl p-4"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className="w-full border rounded-2xl p-4"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      className="w-full border rounded-2xl p-4"
                    />

                  </div>
                )}

                <div className="bg-white border rounded-2xl p-5">

                  <label className="block font-semibold mb-3">
                    Upload Supporting Evidence
                  </label>

                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    accept="image/*,video/*,.pdf,.doc,.docx"
                    className="w-full border rounded-2xl p-4"
                  />

                  <p className="text-sm text-gray-500 mt-3">
                    Multiple images, videos, PDFs, and documents are supported.
                  </p>

                  {selectedFiles.length > 0 && (

                    <div className="mt-5 bg-green-100 p-4 rounded-2xl">

                      <h3 className="font-semibold mb-2">
                        Uploaded Evidence
                      </h3>

                      <ul className="space-y-1">

                        {selectedFiles.map((file, index) => (
                          <li key={index}>
                            • {file.name}
                          </li>
                        ))}

                      </ul>

                    </div>
                  )}

                </div>

                <div className="bg-black text-white rounded-2xl p-5">

                  <h3 className="text-xl font-bold mb-3">
                    AI Safety Intelligence
                  </h3>

                  <p className="text-gray-300">
                    AI systems assist in identifying emergency threats,
                    suspicious activities, priority levels, and report organization.
                  </p>

                  <p className="text-red-400 mt-4 font-semibold">
                    Do not endanger yourself while collecting evidence.
                    Report responsibly and prioritize personal safety.
                  </p>

                </div>

              </div>

            </div>

          </div>

          <div className="text-center mt-10">

            <button
              type="submit"
              className="bg-black text-white px-10 py-5 rounded-2xl text-xl hover:scale-105 transition-transform"
            >
              Submit Official Report
            </button>

          </div>

        </form>
<div className="flex justify-end mb-6">
  <button
    onClick={exportCSV}
    className="bg-green-600 text-white px-6 py-3 rounded-2xl hover:bg-green-700"
  >
    Export Reports CSV
  </button>
</div>
        <div className="mt-14">

          <div className="bg-black text-white rounded-3xl p-7 mb-10">

            <h2 className="text-3xl font-bold mb-6">
              Administrative Dashboard
            </h2>

            <div className="grid md:grid-cols-4 gap-5">

              <div className="bg-gray-800 rounded-2xl p-5">
                <p>Total Reports</p>

                <h3 className="text-4xl font-bold mt-2">
                  {reports.length}
                </h3>
              </div>

              <div className="bg-red-600 rounded-2xl p-5">
                <p>High Priority</p>

                <h3 className="text-4xl font-bold mt-2">
                  {
                    reports.filter(
                      (report) => report.priority === "High"
                    ).length
                  }
                </h3>
              </div>

              <div className="bg-orange-500 rounded-2xl p-5">
                <p>Medium Priority</p>

                <h3 className="text-4xl font-bold mt-2">
                  {
                    reports.filter(
                      (report) => report.priority === "Medium"
                    ).length
                  }
                </h3>
              </div>

              <div className="bg-green-600 rounded-2xl p-5">
                <p>Low Priority</p>

                <h3 className="text-4xl font-bold mt-2">
                  {
                    reports.filter(
                      (report) => report.priority === "Low"
                    ).length
                  }
                </h3>
              </div>

            </div>

          </div>

          <h2 className="text-4xl font-bold text-center mb-8">
            Submitted Reports
          </h2>
          <div className="grid md:grid-cols-3 gap-4 mb-6">

  <input
    type="text"
    placeholder="Search reports..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="border rounded-2xl p-4"
  />

  <select
    value={categoryFilter}
    onChange={(e) =>
      setCategoryFilter(e.target.value)
    }
    className="border rounded-2xl p-4"
  >
    <option>All</option>
    <option>General Issue</option>
    <option>Road Damage</option>
    <option>Water Issue</option>
    <option>Electricity Problem</option>
    <option>Public Safety</option>
    <option>Corruption</option>
    <option>Emergency</option>
    <option>Smuggling Activity</option>
    <option>Suspicious Crime</option>
  </select>

  <select
    value={priorityFilter}
    onChange={(e) =>
      setPriorityFilter(e.target.value)
    }
    className="border rounded-2xl p-4"
  >
    <option>All</option>
    <option>Low</option>
    <option>Medium</option>
    <option>High</option>
    <option>Emergency</option>
  </select>
  </div>


          {reports.length === 0 ? (

            <div className="bg-gray-50 rounded-2xl p-8 text-center text-gray-500">
              No reports available.
            </div>

          ) : (

            <div className="grid gap-7">

              {reports
  .filter((report) => {

  const matchesSearch =
    (
      report.title +
      report.category +
      report.location
    )
      .toLowerCase()
      .includes(
        searchTerm.toLowerCase()
      );

  const matchesCategory =
    categoryFilter === "All" ||
    report.category === categoryFilter;

  const matchesPriority =
    priorityFilter === "All" ||
    report.priority === priorityFilter;

  return (
    matchesSearch &&
    matchesCategory &&
    matchesPriority
  );
})
  .map((report) => (

                <div
  className={
    darkMode
      ? "bg-gray-700 rounded-3xl p-7"
      : "bg-gray-50 rounded-3xl p-7"
  }
>

                  <div className="flex justify-between items-center flex-wrap gap-4">

                    <h3 className="text-3xl font-bold">
                      {report.title}
                    </h3>

                    <div className="flex gap-3">

                      <div className="bg-yellow-100 text-yellow-800 px-5 py-3 rounded-2xl">
                        {report.status}
                      </div>

                      <div
                        className={`px-5 py-3 rounded-2xl text-white ${
                          report.priority === "High"
                            ? "bg-red-600"
                            : report.priority === "Medium"
                            ? "bg-orange-500"
                            : "bg-green-600"
                        }`}
                      >
                        {report.priority} Priority
                      </div>

                    </div>

                  </div>

                  <div className="mt-6 grid md:grid-cols-2 gap-5 text-gray-700">
<p>
  <strong>Report ID:</strong>{" "}
  {report.reportId}
</p>

<p>
  <strong>AI Score:</strong>{" "}
  {report.aiScore}/100
</p>
                    <p>
                      <strong>Category:</strong> {report.category}
                    </p>

                    <p>
                      <strong>Location:</strong> {report.location}
                    </p>

                    <p>
                      <strong>Date:</strong> {report.date}
                    </p>

                    <p>
                      <strong>Time:</strong> {report.time}
                    </p>

                    <p>
                      <strong>Reporter:</strong>{" "}
                      {report.anonymous
                        ? "Anonymous Citizen"
                        : report.name}
                    </p>

                  </div>

                  <div className="mt-5">

                    <h4 className="font-bold text-lg mb-2">
                      Incident Description
                    </h4>

                    <p className="text-gray-700">
                      {report.description}
                    </p>

                  </div>

                  <div className="mt-5">

                    <h4 className="font-bold text-lg mb-2">
                      Supporting Evidence
                    </h4>

                    <ul className="space-y-1 text-gray-700">

                      {report.proofs.map((proof, index) => (
                        <li key={index}>
                          • {proof}
                        </li>
                      ))}

                    </ul>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </div>
  );
  }