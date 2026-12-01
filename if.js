// 조건문: 특정 조건에 따라서 프로그램이 다르게 동작하는 것.
// 조건식: boolean타입만 가능
const score = 75;

/*
if (score >= 60){
  //60점 이상인 경우
  console.log("✅ 합격")
} else {
  console.log("❌불합격")
}
*/


if (score >= 90) {
  console.log("A등급"); // false -> 넘어감
} else if (score >= 80) {
  console.log("B등급"); // true -> 여기서 실행되고 조건문 종료!
} else if (score >= 70) {
  console.log("C등급"); // 위에서 이미 실행됐으므로 검사하지 않음
} else {
  console.log("재시험"); // 위의 모든 조건이 false일 때만 실행
}

//삼항 연산자 변환
//score >=60 ? console.log("✅ 합격") : console.log("❌불합격")
console.log(score >= 60 ? "✅ 합격" : "❌불합격")

const hp = 78;

let tier;

if(hp >=90 ){
  tier = "챌린저"
} else if(hp >=80 ) {
  tier = "다이아"
} else if(hp >= 70){
  tier = "골드"
} else {
  tier = "아이언"
}

console.log("🚀 ~ tier:", tier)


const rateGames = (kills) => {
  return kills >= 10 ? "캐리했다" : "다음판 화이팅"
}

console.log(rateGames(12)); // 캐리
console.log(rateGames(7));  // 다음판에 파이팅

// 비교 연산자
console.log(10 == "10") // 값만 비교
console.log(10 === "10") // 데이터 타입까지 비교

console.log(10 != 10) //false

// 자바스크립트에서 false로 간주되는 것들
/*
  - 0
  -""
  -null
  -undefined
*/

const userInput = "";

if (!userInput){
  //사용자 입력값이 없는 경우
  console.log("값이 비어있습니다. 입력해 주세요!")
}


