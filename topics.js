// 22장 전체에서 뽑는 주제
const DEEP=[
{id:"heart",cat:"연애",title:"그 사람이 끝까지 숨긴 한마디",name:"그 사람의 속마음",img:"lovers",think:"그 사람을 떠올려 주세요",
 steps:["요즘 그 사람은","처음 본 날과 지금","나를 떠올리면","솔직한 진심","이 관계에서 바라는 것","닮은 점, 다른 점","앞으로 한 달","지금 필요한 조언"],read:HEART},
{id:"coming",cat:"연애",title:"이미 내 쪽으로 오고 있는 사람",name:"곧 다가올 인연",img:"star",think:"만나고 싶은 사람을 그려 보세요",
 steps:["어떤 사람이냐면","만나게 되는 자리","나를 처음 본 순간","가까워지는 속도","지금 필요한 조언"],read:COMING},
{id:"message",cat:"나",title:"오늘 이 카드가 나를 부른 이유",name:"나에게 온 메시지",img:"priestess",think:"요즘의 나를 떠올려 주세요",
 steps:["요즘 나는","모르는 척했던 것","카드가 하고 싶은 말","곧 달라지는 것","오늘 해 볼 것"],read:MESSAGE}
];

// 첫 화면에 나오는 순서
const ORDER=["newyear","treat","signs","yesno","twist","lastcall","deleted","heart","nextlove","unaware","ending","coming","behind","message","warning","charm"];
// 쉬는 주제(글은 readings-pick.js에 있어요. ORDER에 넣으면 다시 나와요): twoweeks, friendtalk, regret, savedname, jealous, money, cutoff
const TOPICS=ORDER.map(id=>DEEP.find(t=>t.id===id)||{id,pick:true,img:Object.keys(PICK[id].read)[0],...PICK[id]});
