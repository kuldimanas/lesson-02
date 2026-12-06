import { useState } from "react";
import coursesData  from "../courses.json";

type Course = {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
};

type Application = {
  id: string;
  status: "new" | "approved" | "rejected";
};

function groupBy<T>(
  items: T[],
  getKey: (item: T) => string
): Record<string, T[]> {
  const result: Record<string, T[]> = {};

  for (const item of items) {
    const key = getKey(item);

    if (!result[key]) {
      result[key] = [];
    }

    result[key].push(item);
  }

  return result;
}

const courses: Course[] = coursesData;

const applications: Application[] = [
  { id: "app-1", status: "new" },
  { id: "app-2", status: "approved" },
  { id: "app-3", status: "new" },
  { id: "app-4", status: "rejected" },
  { id: "app-5", status: "approved" },
];

const coursesByCategory = groupBy(
  courses,
  (course) => course.category
);

const applicationsByStatus = groupBy(
  applications,
  (application) => application.status
);

const emptyGroups = groupBy<Course>(
  [],
  (course) => course.category
);

type CourseGroupsProps = {
  groups: Record<string, Course[]>;
};

function CourseGroups({ groups }: CourseGroupsProps) {
  return (
    <section style={styles.section}>
      <h2>Курсы по категориям</h2>

      {Object.entries(groups).length === 0 ? (
        <p>Групп нет</p>
      ) : (
        Object.entries(groups).map(([category, items]) => (
          <div key={category} style={styles.group}>
            <h3>{category}</h3>

            <ul>
              {items.map((course) => (
                <li key={course.id}>
                  {course.title} — мест: {course.seats}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </section>
  );
}

type ApplicationGroupsProps = {
  groups: Record<string, Application[]>;
};

function ApplicationGroups({ groups }: ApplicationGroupsProps) {
  return (
    <section style={styles.section}>
      <h2>Заявки по статусам</h2>

      {Object.entries(groups).map(([status, items]) => (
        <div key={status} style={styles.group}>
          <h3>{status}</h3>

          <ul>
            {items.map((application) => (
              <li key={application.id}>{application.id}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default function Task04() {
  const [showEmpty, setShowEmpty] = useState(false);

  return (
    <main style={styles.container}>
      <h1>Generic-функция groupBy</h1>

      <button onClick={() => setShowEmpty((previous) => !previous)}>
        {showEmpty ? "Показать курсы" : "Проверить пустой массив"}
      </button>

      <CourseGroups
        groups={showEmpty ? emptyGroups : coursesByCategory}
      />

      <ApplicationGroups groups={applicationsByStatus} />
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  section: {
    marginTop: "20px",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  group: {
    marginTop: "12px",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
  },
};
