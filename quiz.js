/*
function add(a, b) {
	return a + b;
}
*/

// 여기에 화살표 함수로 다시 작성하세요.
const add = (a,b) => {
  return a + b
}

console.log(add(5, 3)); // 예상 결과: 8



const minus = (a,b) => {
  return a - b
}

console.log(minus(60,20));

const introduce = (name, age) => {
  return '안녕하세요, ' + name + '님. 당신의 나이는 ' + age + '세입니다.';
};

console.log(introduce("사용자", 29))