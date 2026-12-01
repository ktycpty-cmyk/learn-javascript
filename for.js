// 반복문
/**
 * for 문
 * 세 가지 구성요소: 초기화, 반복 조건식, 증감식
 */

for (let i = 0; i < 10; i++ ){
  console.log(`${i}번째 실행중`)
}

const animals = ["dog", "cat", "rabbit"]

for (let i = 0; i< animals.length; i++){
  console.log(`${i}번째 아이템: ${animals[i]}`)
}

// forEach
const hot = ["강타", "문희준", "이재원", "토니안", "장우혁"]
console.log("hot: ", hot)

// 메서드: 함수
hot.forEach((member, i) => {
  console.log(`${i}번째 멤버: ${member}`)
})