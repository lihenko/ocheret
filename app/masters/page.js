const BOT = "https://t.me/ocheretmasterbot";

export default function MastersPage() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-2">
        Співпраця з майстрами
      </h1>

      <p className="text-center text-gray-500 mb-8">
        Реєстрація займає хвилину і відбувається в Telegram-боті. Після
        підтвердження ви зможете брати замовлення в групі свого міста.
      </p>

      <div className="flex justify-center mb-12">
        <a href={BOT} target="_blank" rel="noopener noreferrer" className="btn inline-flex items-center justify-center rounded-lg   bg-brand px-6 py-3 text-lg font-semibold   text-white transition hover:bg-green-700   focus:outline-none focus:ring-2 focus:ring-green-500 hover:text-white">
          Зареєструватися в боті
        </a>
      </div>

      <div className="space-y-10">
        {/* Принцип роботи */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Як це працює</h2>
          <ol className="list-decimal pl-5 space-y-2 text-gray-500">
            <li>Клієнт залишає заявку на сайті.</li>
            <li>
              Бот публікує анонс заявки в групі вашого міста (Кам'янське або
              Дніпро) без контактів клієнта.
            </li>
            <li>
              Ви натискаєте кнопку «Взяти», і бот надсилає вам у приватні
              повідомлення повні дані заявки, включно з телефоном клієнта.
            </li>
            <li>
              Ви виконуєте роботу, а після завершення закриваєте заявку в боті
              й додаєте фото виконаної роботи.
            </li>
          </ol>
        </div>

        {/* Порядок реєстрації */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Порядок реєстрації</h2>
          <ol className="list-decimal pl-5 space-y-2 text-gray-500">
            <li>Натисніть кнопку «Зареєструватися в боті» та відкрийте бота в Telegram.</li>
            <li>Натисніть Start і дайте відповіді на запитання бота.</li>
            <li>Дочекайтесь підтвердження реєстрації.</li>
            <li>Після підтвердження ви зможете брати заявки в групі свого міста.</li>
          </ol>
          <p className="text-sm text-gray-400">
            Бот може писати вам у приватні повідомлення лише після того, як ви
            самі натиснули Start, тому реєстрація потрібна до того, як ви
            почнете брати заявки.
          </p>
        </div>

        {/* Правила */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Правила співпраці</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-500">
            <li>
              <span className="font-semibold">Ліміт заявок.</span> Одночасно
              можна мати не більше 5 незакритих заявок. Щоб взяти нову, закрийте
              одну з поточних.
            </li>
            <li>
              <span className="font-semibold">Відмова.</span> Якщо ви не можете
              виконати заявку, яку взяли, відмовтесь від неї в боті й вкажіть
              причину.
            </li>
            <li>
              <span className="font-semibold">Завершення.</span> Заявку
              закривають у боті після виконання роботи, з фото результату.
            </li>
            <li>
              <span className="font-semibold">Рейтинг.</span> Кожен майстер має
              рейтинг, який залежить від виконаних заявок.
            </li>
          </ul>
        </div>

        {/* Міста */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Де ми працюємо</h2>
          <p className="text-gray-500">
            Зараз заявки надходять із Кам'янського та Дніпра. Для кожного міста
            є окрема група.
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-400 mt-10 text-center">
        Для роботи потрібен Telegram.
      </p>
    </section>
  );
}