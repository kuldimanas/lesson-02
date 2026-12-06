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

type TableColumn<T> = {
  id: string;
  title: string;
  render: (row: T) => React.ReactNode;
};

type TableProps<T> = {
  rows: T[];
  getRowKey: (row: T) => string;
  columns: TableColumn<T>[];
};

function Table<T>({
  rows,
  getRowKey,
  columns,
}: TableProps<T>) {
  if (rows.length === 0) {
    return <p>Нет данных для отображения</p>;
  }

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.id} style={styles.cell}>
              {column.title}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {rows.map((row) => (
          <tr key={getRowKey(row)}>
            {columns.map((column) => (
              <td key={column.id} style={styles.cell}>
                {column.render(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const courses: Course[] = coursesData;

const applications: Application[] = [
  { id: "app-1", status: "new" },
  { id: "app-2", status: "approved" },
  { id: "app-3", status: "rejected" },
];

const courseColumns: TableColumn<Course>[] = [
  {
    id: "title",
    title: "Название",
    render: (course) => course.title,
  },
  {
    id: "category",
    title: "Категория",
    render: (course) => course.category,
  },
  {
    id: "seats",
    title: "Свободные места",
    render: (course) => course.seats,
  },
  {
    id: "version",
    title: "Версия",
    render: (course) => course.version,
  },
];

const applicationColumns: TableColumn<Application>[] = [
  {
    id: "id",
    title: "Номер заявки",
    render: (application) => application.id,
  },
  {
    id: "status",
    title: "Статус",
    render: (application) => application.status,
  },
];

export default function Task05() {
  const [showEmpty, setShowEmpty] = useState(false);

  const displayedCourses = showEmpty ? [] : courses;

  return (
    <main style={styles.container}>
      <h1>Generic-таблица</h1>

      <section style={styles.section}>
        <h2>Курсы</h2>

        <button onClick={() => setShowEmpty((previous) => !previous)}>
          {showEmpty ? "Показать курсы" : "Проверить пустую таблицу"}
        </button>

        <Table<Course>
          rows={displayedCourses}
          getRowKey={(course) => course.id}
          columns={courseColumns}
        />
      </section>

      <section style={styles.section}>
        <h2>Заявки</h2>

        <Table<Application>
          rows={applications}
          getRowKey={(application) => application.id}
          columns={applicationColumns}
        />
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: "800px",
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
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
  },
  cell: {
    border: "1px solid #ccc",
    padding: "10px",
    textAlign: "left",
  },
};
