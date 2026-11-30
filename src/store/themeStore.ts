import { create } from "zustand/react";
import { persist } from "zustand/middleware";

export type ThemeType = "light" | "dark";

export type ThemeState = {
    theme: ThemeType;
    onChangeTheme: VoidFunction;
};

// create<ThemeState>()를 실행하고, 그 결과가 함수가 반환되어서 그걸 다시 실행
// zustand를 통한 스토어 생성 : create<스토어에 저장항목 타입>()(persist)
export const useThemeStore = create<ThemeState>()(
    // persist는 이렇게 마련한 store(전역저장소)와 localStorage를 연결하는 미들웨어
    // persist를 사용하면 localStorage에 자동 저장/불러오기 기능이 추가됨

    // persist(초기값, localStorage의 설정)
    // 첫번째 매개변수의 초기값을 함수 () => {} 넣을건데,
    // (스토어의 값을 바꿀 수 있는 명령 set) => ({ theme, onChange })
    persist(
        set => ({
            theme: "light",
            onChangeTheme: () =>
                set(state => ({ theme: state.theme === "light" ? "dark" : "light" })),
        }),
        { name: "theme-storage" },
    ),
);
