// 커밋 메시지 규칙은 CONTRIBUTING.md의 "2. 커밋 메시지"를 따른다.
const HEADER_PATTERN = /^(Feat|Fix|Refactor|Design|Chore|Hotfix): \S.* \[#\d+\]$/;

const commitlintConfig = {
  plugins: [
    {
      rules: {
        "header-convention": ({ header }) => [
          HEADER_PATTERN.test(header ?? ""),
          "커밋 메시지는 '타입: 작업 내용 [#이슈번호]' 형식이어야 합니다. (예: Feat: 로그인 페이지 구현 [#7])\n    타입: Feat, Fix, Refactor, Design, Chore, Hotfix",
        ],
      },
    },
  ],
  rules: {
    "header-convention": [2, "always"],
    "header-max-length": [2, "always", 50],
    "body-leading-blank": [2, "always"],
  },
};

export default commitlintConfig;
