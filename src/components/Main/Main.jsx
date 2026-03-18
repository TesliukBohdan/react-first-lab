import './Main.css';

function Main() {
  return (
    <main className="main-container">
      <div className="content">
        <h2>Ласкаво просимо до мого першого React-додатка!</h2>
        <p>Створення компонентів — це як складання конструктора LEGO. Кожна частина сторінки — це окрема деталь.</p>
        <button className="action-button" onClick={() => alert('Вітаю! React працює!')}>
          Натисни мене
        </button>
      </div>
    </main>
  );
}

export default Main;