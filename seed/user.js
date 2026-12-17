// 사용자 정보를 집어넣는 seed 프로그램

import { ADMIN_TOKEN, BASE_URL } from "./config.js";

const API_URL = BASE_URL + "/admin/user/create";

async function generateUsers(count) {
    // count로 들어온 횟수만큼
    for (let i = 0; i < count; i++) {
        try {
            // 회원 정보를 만들어서 백엔드에게 요청

            // username이나 nickname, email은 겹치는 값이면 안됨. unique여야 하니까.
            // 겹치지 않는 값을 만들어되는데
            // 손쉬운 도구는 '시간'을 이용할 수 있음

            // 날짜를 사용하는 방법으로 한다면
            // Date.now() : 현재 시간을 구함
            // .toString() : 문자열로 변환
            // .slice(-4) : 마지막의 4자리만 가져옮

            // random 사용하는 방법
            // Math.random() : 랜덤한 숫자를 만드는 메서드
            // .toString(숫자) : 숫자 진법을 통해 string으로 변환함  => 36진법은 0~9, a~z까지 사용 가능
            // const unique = Date.now(),toString().slice(-4)
            const unique = Math.random().toString(36).slice(-5);

            const dummyData = {
                username: `user_${unique}`,
                password: "password123",
                nickname: `유저_${unique}`,
                email: `user_${unique}@test.com`,
                phoneNumber: "010-1234-5678",
                gender: "MALE",
                role: "USER"
            };

            // 만들어진 dummyData를 백엔드에게 전달
            // fetch(주소, 옵션);
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${ADMIN_TOKEN}`
                },
                body: JSON.stringify(dummyData),
            });
            console.log(`[${i + 1}/${count}] ${response.ok ? "성공" : "실패"} / ${unique}`)
        } catch (error) {
            console.log(error);
        }
    }
}

generateUsers(300).then(() => {});