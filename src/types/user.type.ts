// Enum 타입
// type ThemeType = "light" | "dark"' <- 유니온 타입을 사용하는 것과
//                                       결과론적으로는 2개의 값만 저장할 수 있다는 점에서 같음
// 내부적으로는 유니온 타입은 string 타입이 허용되어져 있는 상태이고
// Enum 타입은 GenderType이라는 객체의 2개의 key(MALE, FEMALE)이 허용되어져 있는 상태
// 이로써 개발자가 편하게 사용할 수 있는 점은, 자동완성을 지원해줌

import type { OptionType } from "../components/common/select/SelectGroup.tsx";

export type User = {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    username: string;
    nickname: string;
    email: string;
    phoneNumber: string;
    gender: GenderType;
    role: RoleType;
};

export const GenderType = {
    MALE: "MALE",
    FEMALE: "FEMALE",
} as const;

export type GenderType = (typeof GenderType)[keyof typeof GenderType];

export const genderOptions: OptionType[] = [
    { text: "남자", value: GenderType.MALE },
    { text: "여자", value: GenderType.FEMALE },
];

export const RoleType = {
    USER: "USER",
    ADMIN: "ADMIN",
} as const;

export const roleOptions: OptionType[] = [
    { text: "관리자", value: RoleType.ADMIN },
    { text: "사용자", value: RoleType.USER },
];

export type RoleType = (typeof RoleType)[keyof typeof RoleType];
