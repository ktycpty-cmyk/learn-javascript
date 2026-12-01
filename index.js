//콘솔 탭에 출력
console.log("Hello world");

// 변수: 값(value)을 저장하는 이름을 가진 공간
let username = "사용자";

console.log("username",username);

username = "사용자2"; //재할당 
console.log("🚀 ~ username:", username)


/* 
const = 상수(변하지 않는 값)
let = 변수(변할 수 있는 값)
*/

//데이터 타입

//1. 숫자
const num = 10;

//2. 문자열
const str = "hello world";

//3. boolean (true, false)
const isDarkMode = true;
console.log("🚀 ~ isDarkMode:", isDarkMode)

// null vs undefined
/* 
null: 개발자가 의도를 가지고 값을 비운 상태
undefined: 의도하지 않았지만 값이 비워져 있는 상태(정의 되지 않은 상태)
*/

const empty = null;
console.log("🚀 ~ empty:", empty)

let userage; // 변수 선언만
console.log("🚀 ~ userage:", userage)

//데이터 타입 확인 방법
console.log("num type:", typeof num);
// str, isDarkMode, empty

console.log("str type:", typeof str);
console.log("isDarkMode type:", typeof isDarkMode);
console.log("empty type:", typeof empty);
