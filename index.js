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


/**
 * 함수: 특정 기능을 수행하도록 만든 코드조각
 */

//함수 정의, 선언
/*function greeting(){
  //실행할 로직
  console.log("사용자님, 반갑습니다.")
}
*/

// 화살표 함수 변환
const greeting = () => {
  //실행할 로직
  console.log("사용자님, 반갑습니다.")
}

//함수 실행, 호출
greeting()

const calulator = () => {
  console.log(1201+ 1127)
}
calulator()

// parameter (매개변수): 함수를 정의하는 부분에서 받는 변수
const userGreeting = (username) => {
  //console.log("username", username)
  // 실행할 로직
  
  console.log(`${username}님, 반갑습니다.`)
}

//augument(인자): 함수를 호출하는 부분에서 보내는 값
userGreeting("직원")

console.log("username",username)

/*
// add 함수에서 숫자 2개를 parameter로 받아서 콘솔에 출력하게끔 하기
const add = (num1, num2) =>{
  console.log("결과: ", num1+num2)
}

add(23,12)
*/
const add = (num1, num2) => {
  return num1 + num2
}

const double = (num) => {
  return num * 2
}

const result = add(54, 87)
console.log("🚀 ~ result:", result)

double(result)
console.log("🚀 ~ double(result):", double(result))

/*
const splitBill = (num4, num5) => {
  return num4/num5
}
*/

const splitBill = (total, people) => 
total/people

const resultpay = splitBill(56000,4)
console.log("🚀 ~ resultpay:", resultpay)

