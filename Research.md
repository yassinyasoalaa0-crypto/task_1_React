What is React, and why do we use it?
بدل ما تكتب صفحة كاملة في ملف واحد، تقدر تقسّم الصفحة إلى أجزاء صغيرة اسمها Components، وكل Component بيكون مسؤول عن جزء معين.

==============================================================================================

What is Vite, and why is it used with React?
ببساطة، Vite هي أداة بتساعدنا نجهّز ونشغّل مشروع React أثناء التطوير.

يعني React مسؤولة عن بناء واجهة المستخدم، لكن Vite بتساعدنا في تشغيل المشروع وتجهيز الملفات.

أهم مميزاتها:
1. Fast Development Server: بتشغّل المشروع بسرعة.
2. Hot Module Replacement (HMR): لما تعدّل في الكود، بتشوف التغييرات بسرعة من غير ما تحتاج تعمل Reload كامل للصفحة في كل مرة.
3. Build: بتجهّز ملفات المشروع 

(npm run dev)
أنت كده بتشغّل Development Server الخاص بـ Vite.

==============================================================================================

What is the purpose of main.tsx in a React application?

ملف main.tsx هو نقطة البداية (Entry Point) بتاعة تطبيق React.
يعني هو الملف اللي بيبدأ منه تشغيل التطبيق، وبيوصل كود React بصفحة الـ HTML.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

==============================================================================================

What is the purpose of App.tsx in a React application?

لو main.tsx هو نقطة بداية تشغيل التطبيق، يبقى App.tsx هو المكون الرئيسي اللي بنبني جواه شكل التطبيق.
يعني بنجمع فيه الـ Components المختلفة.

function App() {
  return (
    <>
      <Header />
      <MembersList />
      <Footer />
    </>
  )
}

export default App

==============================================================================================

What is JSX, and how is it different from HTML?

ببساطة، JSX هي طريقة بتخلينا نكتب شكل واجهة المستخدم داخل JavaScript أو TypeScript باستخدام شكل قريب جدًا من HTML.

function App() {
  const name = "Ahmed";

  return (
    <div>
      <h1>Hello, {name}</h1>
    </div>
  );
}
هنا إحنا كتبنا عناصر شبه HTML، لكن استخدمنا JavaScript داخلها عن طريق {}

==============================================================================================

Why do we use className instead of class in JSX?

لأن JSX بيتكتب داخل JavaScript، وكلمة class ليها معنى محجوز في JavaScript، وبتُستخدم لإنشاء Classes.
عشان كده React بتستخدم className لتحديد أسماء الـ CSS Classes.

==============================================================================================

Why should React component names start with a capital letter?

لأن React محتاجة تميّز بين حاجتين:
1. HTML Elements زي div, h1, p.
2. Custom Components اللي إحنا بنعملها زي Header, MemberCard.
React بتستخدم شكل الاسم عشان تعرف تتعامل معاه إزاي.

==============================================================================================


What is the difference between JavaScript expressions and statements in JSX?

Expression (تعبير):
هو أي كود JavaScript بيطلع منه قيمة (Value).

<10 + 5 = 15>

Statement (جملة برمجية):
هو أمر بيطلب من JavaScript تنفيذ عملية، ومش بيكون تعبير بيرجع قيمة نقدر نحطها مباشرة داخل JSX.

<if (isAvailable) {
  console.log("Available");
}>

==============================================================================================

What are Props in React, and why do we use them?

الـ Props هي طريقة بنستخدمها عشان نبعت بيانات من Component أب (Parent) إلى Component ابن (Child).

==============================================================================================

What is the difference between Type and Interface in TypeScript?

الاتنين بنستخدمهم علشان نحدد شكل البيانات (Data Structure)، يعني نحدد إيه الخصائص الموجودة في الـ Object ونوع كل خاصية

Type:
مينفعش نعرّف نفس الـ Type مرتين بنفس الاسم، لكن نقدر نستخدمه في حاجات أوسع زي Union Types.

Interface:
ممكن نعملها Declaration Merging، يعني نعرّف نفس الـ Interface أكتر من مرة، وTypeScript تدمج التعريفات.

==============================================================================================

What are Default Props / Default Values in React?

ساعات الـ Component بيستقبل Props، لكن ممكن الـ Parent ميبعتش قيمة معينة.

هنا نقدر نحدد قيمة افتراضية (Default Value) يستخدمها الـ Component لو القيمة مش موجودة.

<type HeaderProps = {
  title?: string;
};

function Header({ title = "Welcome" }: HeaderProps) {
  return <h1>{title}</h1>;
}>

الحالة الأولى:
<Header title="Our Team" /> ==> ( Our Team)

الحالة الثانية:
<Header /> ==> (Welcome)

==============================================================================================

 What is the difference between Conditional Rendering using Ternary Operator and Logical AND (&&) in React?

 الاتنين بنستخدمهم علشان نعرض عناصر في الصفحة بناءً على شرط، لكن فيه فرق بينهم.

أولًا: Ternary Operator (? :)
بنستخدمه لما يكون عندنا اختيارين: لو الشرط صح اعرض حاجة، ولو غلط اعرض حاجة تانية.

ثانيًا: Logical AND (&&)
بنستخدمه لما نكون عايزين نعرض حاجة لو الشرط صح فقط، ولو غلط مش عايزين نعرض حاجة.

==============================================================================================


What is the difference between the Nullish Coalescing Operator (??) and the Logical OR Operator (||) in JavaScript?

أولًا: Logical OR (||)
لو القيمة الأساسية Falsey، بيرجع القيمة البديلة

ثانيًا: Nullish Coalescing (??)
بيرجع القيمة البديلة فقط لو القيمة الأساسية:
- null
- undefined

==============================================================================================

Why does React require a key prop when rendering lists?

لما بنستخدم map() علشان نعرض مجموعة من العناصر، لازم ندي كل عنصر key مميزة.
علشان React تقدر تميّز كل عنصر عن التاني، وتعرف مين اتضاف أو اتحذف أو اتغير، من غير ما تحتاج تعيد تحديث كل العناصر.

==============================================================================================

What is the children prop in React, and what is ReactNode?

الـ children هي المحتوى اللي بتحطه داخل Component من بين الـ Opening Tag والـ Closing Tag.

<Card>
  <h1>Hello</h1>
  <p>Welcome</p>
</Card>

- Card هو الـ Component.
- <h1> و<p> هما الـ children.

