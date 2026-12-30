# 타로하루

끌리는 카드를 골라 풀이를 읽는 타로 웹앱이에요. 설치나 빌드 없이 `index.html`만 열면 돌아가요.

## 실행

`index.html`을 브라우저로 열거나, 폴더에서 아래 명령을 실행하고 http://localhost:8000 을 열어요.

```
python3 -m http.server 8000
```

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 화면, 스타일, 동작 |
| `topics.js` | 첫 화면에 나오는 주제와 순서(`ORDER`) |
| `deck.js` | 카드 22장 정보 |
| `readings.js`, `readings-coming.js`, `readings-message.js` | 22장으로 보는 주제 3개의 풀이 |
| `readings-pick.js` | 네 장 중 한 장을 고르는 주제들의 풀이 |
| `cards/` | 카드 그림 |
| `fonts/` | Pretendard 글꼴(SIL OFL, `fonts/LICENSE.txt`) |

## 새 주제 넣기

1. `readings-pick.js`에 주제 한 덩어리(제목, 단계, 카드 네 장의 풀이)를 추가해요.
2. `topics.js`의 `ORDER`에 그 id를 넣어요. 빼면 첫 화면에서 사라지고 글은 남아요.

찜과 간직한 풀이는 서버가 아니라 쓰는 사람의 브라우저에만 저장돼요.
