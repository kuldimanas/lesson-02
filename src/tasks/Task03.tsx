import { useState } from "react";

type UseSelectionResult = {
  selectedId: string | null;
  select: (id: string) => void;
  reset: () => void;
};

function useSelection(): UseSelectionResult {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function select(id: string): void {
    setSelectedId(id);
  }

  function reset(): void {
    setSelectedId(null);
  }

  return {
    selectedId,
    select,
    reset,
  };
}

// function checkSelectionType(selection: UseSelectionResult): void {
//   selection.select(123);
// }

type CourseListProps = {
  selection: UseSelectionResult;
};

function CourseList({ selection }: CourseListProps) {
  const courses = [
    { id: "react", title: "React-интерфейсы" },
    { id: "typescript", title: "Типизация данных" },
    { id: "next", title: "Серверный rendering" },
  ];

  return (
    <section style={styles.section}>
      <h2>Список курсов</h2>

      {courses.map((course) => (
        <div key={course.id} style={styles.course}>
          <span>{course.title}</span>

          <button onClick={() => selection.select(course.id)}>
            Выбрать
          </button>
        </div>
      ))}
    </section>
  );
}

type SelectionInfoProps = {
  selection: UseSelectionResult;
};

function SelectionInfo({ selection }: SelectionInfoProps) {
  return (
    <section style={styles.section}>
      <h2>Информация о выборе</h2>

      {selection.selectedId === null ? (
        <p>Курс не выбран</p>
      ) : (
        <p>Выбранный курс: {selection.selectedId}</p>
      )}

      <button onClick={selection.reset}>
        Сбросить выбор
      </button>
    </section>
  );
}

export default function App() {
  const selection = useSelection();

  return (
    <main style={styles.container}>
      <h1>Custom hook useSelection</h1>

      <CourseList selection={selection} />

      <SelectionInfo selection={selection} />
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
  course: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    padding: "10px 0",
  },
};
