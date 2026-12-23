console.log('Hello world')
let score = 70
score =85
console.log('score : ' , score)
const course = '02739241'
console.log('course : ' , course)
console.log(typeof 24)
console.log(typeof '24')
console.log(typeof true)
console.log(typeof [85 , 72 , 91])
console.log(typeof {name : 'Jarvis'})
let nothing
console.log(typeof nothing)

// ---------- W04-P2: operator และข้อความ ----------
const a = 12
const b = 5
console.log(a + b, a - b, a * b, a / b, a % b)
console.log(2 + 3 * 4)
console.log((2 + 3) * 4)
console.log(2 * (12 - 5) / 2)
const first = 'Jarvis'
const last = 'Friday'
console.log(first + ' ' + last)
console.log(`สวัสดี ${first} ${last}`)
const x = '1'
const y = '2'
console.log(x + y)
console.log(Number(x) + Number(y))

// ---------- W04-P3: เงื่อนไข ----------

console.log(5 == '5', 5 === '5')
const age = 20
const hasCard = false
console.log(age >= 18 && hasCard, age >= 18 || hasCard, !hasCard)
const nickname = ''
if (!nickname) {
    console.log('ยังไม่ได้ใส่ชื่อเล่น')
}

const calculateGrade = (point) => {
    if (point >= 90) {
        return 'A'
    } else if (point >= 80) {
        return 'B'
    } else if (point >= 70) {
        return 'C'
    } else if (point >= 60) {
        return 'D'
    } else {
        return 'F'
  }
}
console.log(95, calculateGrade(95))
console.log(80, calculateGrade(80))
console.log(79, calculateGrade(79))
console.log(60, calculateGrade(60))
console.log(59, calculateGrade(59))

const day = 2
switch (day) {
    case 1:
        console.log('Monday')
    break
    case 2:
        console.log('Tuesday')
    break
    default:
        console.log('Invalid day')
}

// ---------- W04-P4: ลูป ----------

let round = 0
while (round < 3) {
    console.log('round' , round)
    round++
}
for (let n = 1; n <= 12; n++) {
    console.log('2 x ${n} = ${2 * n}')
}
let evenCount = 0
for (let n=1; n <= 20; n++) {
    if (n % 2 === 0){
        evenCount++
    }
}
console.log('เลขคู่ 1-20 มี' , evenCount , 'ตัว')
