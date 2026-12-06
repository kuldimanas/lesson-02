import './App.css'
import Task01 from "./tasks/Task01";
import Task02 from "./tasks/Task02";
import Task03 from "./tasks/Task03";
import Task04 from "./tasks/Task04";
import Task05 from "./tasks/Task05";
import Task06 from "./tasks/Task06";
import Task07 from "./tasks/Task07";
import Task08 from "./tasks/Task08";
import Task09 from "./tasks/Task09";
import Task10 from "./tasks/Task10";

export default function App() {
  return (
    <>

      <div className='box'>
        <h3>01. Props и состояние карточки</h3>
        <Task01 />
      </div>

      <div className='box'>
        <h3>02. События и значения формы</h3>
        <Task02 />
      </div>

      <div className='box'>
        <h3>03. Тип результата custom hook</h3>
        <Task03 />
      </div>

      <div className='box'>
        <h3>04. Generic-функция группировки</h3>
        <Task04 />
      </div>

      <div className='box'>
        <h3>05. Generic-таблица с ключом строки</h3>
        <Task05 />
      </div>

      <div className='box'>
        <h3>06. Utility types и разрешённое изменение</h3>
        <Task06 />
      </div>

      <div className='box'>
        <h3>07. DTO в модель интерфейса</h3>
        <Task07 />
      </div>

      <div className='box'>
        <h3>08. Runtime-проверка внешних данных</h3>
        <Task08 />
      </div>

      <div className='box'>
        <h3>09. Типизированная форма редактирования</h3>
        <Task09 />
      </div>

      <div className='box'>
        <h3>10. Контракты типизированного dashboard</h3>
        <Task10 />
      </div>

    </>
  );
}