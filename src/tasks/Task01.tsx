import { useState } from "react";
import coursesData from "../courses.json";

type Course = {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
};

type CourseCardProps = {
  course: Course;
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const courses: Course[] = coursesData;

function CourseCard({
  course,
  selectedId,
  onSelect,
}: CourseCardProps) {
  const isSelected = selectedId === course.id;

  return (
    <article
      style={{
        border: isSelected ? "2px solid blue" : "1px solid gray",
        borderRadius: "8px",
        padding: "12px",
        marginBottom: "12px",
      }}
    >
      <h3>{course.title}</h3>

      <p>ID: {course.id}</p>
      <p>Категория: {course.category}</p>
      <p>Свободных мест: {course.seats}</p>
      <p>Версия: {course.version}</p>

      <button onClick={() => onSelect(course.id)}>
        {isSelected ? "Выбран" : "Выбрать курс"}
      </button>
    </article>
  );
}

export default function Task01() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function handleSelect(id: string) {
    setSelectedId(id);
  }

  return (
    <main style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h1>Каталог курсов</h1>

      <p>
        Выбранный курс: {selectedId ?? "ничего не выбрано"}
      </p>

      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          selectedId={selectedId}
          onSelect={handleSelect}
        />
      ))}

      <p style={{ margin: '50px 50px 10px', color: "#fff" }}>
        <span style={{ fontStyle: 'bold', fontSize: '24px' }}>Корректный вызов</span><br />
      </p>

      <p style={{ margin: '50px 50px 10px', color: "#fff" }}>
        {`<CourseCard
          course={courses[0]}
          selectedId={selectedId}
          onSelect={handleSelect}
        />`}
      </p>

      <p style={{ margin: '50px 50px 10px', color: "#fff" }}>
        <span style={{ fontStyle: 'bold', fontSize: '24px' }}>Вызов с ожидаемой ошибкой</span><br />
      </p>

      <p style={{ margin: '50px 50px 10px', color: "#fff" }}>
        {`<CourseCard
          course={courses[0]}
          selectedId={123}
          onSelect={handleSelect}
        />`}
      </p>
      
    </main>
  );
}
