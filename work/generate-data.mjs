import { mkdirSync, writeFileSync } from 'node:fs';

const out = new URL('../src/data/', import.meta.url);
mkdirSync(out, { recursive: true });

const rawWords = `
about|关于；大约|介词|A1
after|在……之后|介词|A1
again|再次|副词|A1
all|全部|限定词|A1
also|也|副词|A1
always|总是|副词|A1
and|和；并且|连词|A1
another|另一个|限定词|A1
answer|回答；答案|动词/名词|A1
any|任何；一些|限定词|A1
ask|问；请求|动词|A1
at|在|介词|A1
away|离开|副词|A1
back|返回；后面|副词/名词|A1
bad|坏的；糟糕的|形容词|A1
be|是；处于|动词|A1
because|因为|连词|A1
before|在……之前|介词|A1
best|最好的|形容词|A1
better|更好的|形容词|A1
big|大的|形容词|A1
book|书；预订|名词/动词|A1
both|两者都|限定词|A1
bring|带来|动词|A1
but|但是|连词|A1
buy|购买|动词|A1
call|打电话；称呼|动词|A1
can|能够|情态动词|A1
change|改变；零钱|动词/名词|A1
child|孩子|名词|A1
city|城市|名词|A1
close|关闭；近的|动词/形容词|A1
come|来|动词|A1
company|公司；陪伴|名词|A1
day|天；白天|名词|A1
different|不同的|形容词|A1
do|做|动词|A1
down|向下|副词|A1
early|早的；提早|形容词/副词|A1
easy|容易的|形容词|A1
eat|吃|动词|A1
end|结束；末尾|动词/名词|A1
enough|足够的|限定词|A1
even|甚至|副词|A1
every|每一个|限定词|A1
example|例子|名词|A1
family|家庭|名词|A1
feel|感觉|动词|A1
few|少数的|限定词|A1
find|找到；发现|动词|A1
first|第一；首先|形容词/副词|A1
food|食物|名词|A1
for|为了；给|介词|A1
friend|朋友|名词|A1
from|从；来自|介词|A1
get|得到；变得|动词|A1
give|给|动词|A1
go|去|动词|A1
good|好的|形容词|A1
great|很棒的；大的|形容词|A1
group|小组；群体|名词|A1
have|有|动词|A1
help|帮助|动词/名词|A1
here|这里|副词|A1
home|家；在家|名词/副词|A1
hope|希望|动词/名词|A1
how|如何；多么|副词|A1
idea|想法|名词|A1
if|如果|连词|A1
important|重要的|形容词|A1
in|在……里面|介词|A1
into|进入|介词|A1
job|工作；职位|名词|A1
just|刚刚；只是|副词|A1
keep|保持；保留|动词|A1
know|知道；认识|动词|A1
large|大的|形容词|A1
last|最后的；持续|形容词/动词|A1
late|晚的；迟到|形容词/副词|A1
learn|学习|动词|A1
leave|离开；留下|动词|A1
life|生活；生命|名词|A1
like|喜欢；像|动词/介词|A1
little|小的；少量|形容词|A1
live|生活；居住|动词|A1
long|长的；长时间|形容词|A1
look|看；看起来|动词|A1
love|爱；喜欢|动词/名词|A1
make|制作；使得|动词|A1
man|男人；人|名词|A1
many|许多|限定词|A1
meet|见面；认识|动词|A1
money|钱|名词|A1
more|更多|限定词|A1
most|大多数；最|限定词|A1
move|移动；搬家|动词|A1
much|许多；非常|限定词|A1
name|名字；命名|名词/动词|A1
need|需要|动词/名词|A1
never|从不|副词|A1
new|新的|形容词|A1
next|下一个|形容词|A1
night|夜晚|名词|A1
no|不；没有|限定词|A1
not|不|副词|A1
now|现在|副词|A1
number|数字；数量|名词|A1
of|……的|介词|A1
off|离开；关闭|副词|A1
often|经常|副词|A1
old|旧的；年老的|形容词|A1
on|在……上；开启|介词|A1
one|一；一个|数词|A1
only|仅仅；唯一的|副词|A1
open|打开；开放的|动词/形容词|A1
or|或者|连词|A1
other|其他的|形容词|A1
out|出去；在外|副词|A1
over|在……上方；结束|介词|A1
part|部分|名词|A1
people|人们|名词|A1
place|地方；放置|名词/动词|A1
plan|计划|名词/动词|A1
play|玩；播放|动词|A1
please|请；使高兴|副词/动词|A1
point|重点；指出|名词/动词|A1
problem|问题|名词|A1
put|放|动词|A1
question|问题；提问|名词/动词|A1
read|阅读|动词|A1
really|确实；非常|副词|A1
right|正确的；右边|形容词/名词|A1
same|相同的|形容词|A1
say|说|动词|A1
school|学校|名词|A1
see|看见；明白|动词|A1
seem|似乎|动词|A1
small|小的|形容词|A1
so|所以；如此|副词/连词|A1
some|一些|限定词|A1
something|某事；某物|代词|A1
start|开始|动词/名词|A1
still|仍然|副词|A1
stop|停止；车站|动词/名词|A1
take|拿；花费|动词|A1
talk|交谈|动词/名词|A1
tell|告诉|动词|A1
thank|感谢|动词|A1
that|那个；那|限定词|A1
then|然后；当时|副词|A1
there|那里|副词|A1
thing|事情；东西|名词|A1
think|想；认为|动词|A1
this|这个|限定词|A1
time|时间；次数|名词|A1
today|今天|副词/名词|A1
too|也；太|副词|A1
try|尝试|动词|A1
under|在……下面|介词|A1
up|向上；起来|副词|A1
use|使用；用途|动词/名词|A1
very|非常|副词|A1
wait|等待|动词|A1
want|想要|动词|A1
water|水|名词|A1
way|方式；道路|名词|A1
week|周|名词|A1
well|好地；健康的|副词|A1
what|什么|代词|A1
when|什么时候；当……时|副词|A1
where|哪里|副词|A1
which|哪一个|限定词|A1
who|谁|代词|A1
why|为什么|副词|A1
with|和；带有|介词|A1
woman|女人|名词|A1
work|工作；起作用|动词/名词|A1
world|世界|名词|A1
write|写|动词|A1
year|年|名词|A1
able|能够的|形容词|A2
account|账户；说明|名词|A2
add|添加|动词|A2
almost|几乎|副词|A2
already|已经|副词|A2
around|周围；大约|副词|A2
available|可用的；有空的|形容词|A2
become|变成|动词|A2
begin|开始|动词|A2
believe|相信|动词|A2
break|打破；休息|动词/名词|A2
build|建造；建立|动词|A2
business|生意；商业|名词|A2
care|关心；照顾|动词/名词|A2
carry|携带|动词|A2
check|检查；查看|动词|A2
choose|选择|动词|A2
clear|清楚的；清理|形容词/动词|A2
computer|电脑|名词|A2
cost|花费；成本|动词/名词|A2
create|创造；创建|动词|A2
decide|决定|动词|A2
door|门|名词|A2
during|在……期间|介词|A2
each|每个|限定词|A2
ever|曾经|副词|A2
experience|经历；体验|名词/动词|A2
explain|解释|动词|A2
fact|事实|名词|A2
follow|跟随；遵循|动词|A2
free|免费的；自由的|形容词|A2
full|满的；完整的|形容词|A2
game|游戏；比赛|名词|A2
happen|发生|动词|A2
hard|困难的；努力地|形容词/副词|A2
hear|听见|动词|A2
high|高的|形容词|A2
hold|拿着；举行|动词|A2
hour|小时|名词|A2
include|包括|动词|A2
information|信息|名词|A2
internet|互联网|名词|A2
kind|种类；友善的|名词/形容词|A2
language|语言|名词|A2
later|稍后|副词|A2
listen|听|动词|A2
maybe|也许|副词|A2
mean|意思是|动词|A2
message|消息|名词|A2
minute|分钟|名词|A2
must|必须|情态动词|A2
online|在线的|形容词/副词|A2
order|点单；订单|动词/名词|A2
own|自己的；拥有|形容词/动词|A2
pay|付款|动词|A2
phone|手机；打电话|名词/动词|A2
possible|可能的|形容词|A2
price|价格|名词|A2
ready|准备好的|形容词|A2
remember|记得|动词|A2
run|跑；运行|动词|A2
send|发送|动词|A2
service|服务|名词|A2
share|分享；份额|动词/名词|A2
show|展示；节目|动词/名词|A2
someone|某人|代词|A2
soon|很快|副词|A2
stay|停留；保持|动词|A2
study|学习；研究|动词/名词|A2
sure|确定的|形容词|A2
system|系统|名词|A2
together|一起|副词|A2
travel|旅行|动词/名词|A2
turn|转动；轮次|动词/名词|A2
understand|理解|动词|A2
until|直到|介词/连词|A2
video|视频|名词|A2
visit|参观；拜访|动词|A2
without|没有|介词|A2
worry|担心|动词|A2
accept|接受|动词|B1
allow|允许|动词|B1
appear|出现；似乎|动词|B1
apply|申请；应用|动词|B1
avoid|避免|动词|B1
compare|比较|动词|B1
complete|完成；完整的|动词/形容词|B1
continue|继续|动词|B1
control|控制|动词/名词|B1
develop|发展；培养|动词|B1
effect|影响；效果|名词|B1
expect|期待；预计|动词|B1
focus|专注；重点|动词/名词|B1
future|未来|名词|B1
improve|改善；提高|动词|B1
instead|代替；反而|副词|B1
manage|管理；设法做到|动词|B1
matter|要紧；事情|动词/名词|B1
notice|注意到；通知|动词/名词|B1
offer|提供；提议|动词/名词|B1
practice|练习|动词/名词|B1
prepare|准备|动词|B1
probably|很可能|副词|B1
process|过程；处理|名词/动词|B1
provide|提供|动词|B1
reason|原因|名词|B1
receive|收到|动词|B1
result|结果|名词|B1
save|保存；节省|动词|B1
simple|简单的|形容词|B1
solve|解决|动词|B1
support|支持|动词/名词|B1
though|虽然；不过|连词/副词|B1
value|价值；重视|名词/动词|B1
website|网站|名词|B1
whether|是否|连词|B1
connect|连接；联系|动词|B1
describe|描述|动词|B1
goal|目标|名词|B1
record|记录；录制|动词/名词|B1
`.trim();

const wordRows = rawWords.split('\n').map((line) => line.split('|'));
const collocations = {
  make: ['make a plan', 'make time'], get: ['get ready', 'get better'], take: ['take time', 'take a break'],
  have: ['have time', 'have a look'], give: ['give help', 'give an example'], go: ['go home', 'go online'],
  come: ['come back', 'come together'], feel: ['feel better', 'feel worried'], look: ['look good', 'look for'],
  work: ['work together', 'work well'], learn: ['learn English', 'learn from'], use: ['use a phone', 'easy to use'],
  help: ['help someone', 'ask for help'], check: ['check online', 'check the price'], share: ['share an idea', 'share online'],
  focus: ['focus on', 'main focus'], practice: ['practice English', 'daily practice'], improve: ['improve your English', 'improve over time'],
};

function exampleFor(word, pos) {
  if (word === 'be') return ['Be clear and kind.', '表达要清楚，也要友善。'];
  if (word === 'can') return ['You can start today.', '你今天就可以开始。'];
  if (word === 'must') return ['We must keep it simple.', '我们必须让它保持简单。'];
  if (pos.includes('动词')) return [`I often use “${word}” when I speak English.`, `我说英语时经常使用“${word}”这个词。`];
  if (pos.includes('形容词')) return [`“${word}” is a useful word for daily English.`, `“${word}”是日常英语中很实用的词。`];
  if (pos.includes('名词')) return [`The word “${word}” is common in daily English.`, `“${word}”这个词在日常英语中很常见。`];
  return [`You will often see “${word}” in simple English.`, `你会经常在简单英语中看到“${word}”。`];
}

const words = wordRows.map(([word, chinese, partOfSpeech, level], index) => {
  const [example, exampleChinese] = exampleFor(word, partOfSpeech);
  return {
    id: index + 1, word, chinese, partOfSpeech, level,
    collocations: collocations[word] || [`${word} + 常见表达`, `用 ${word} 造句`],
    example, exampleChinese,
  };
});

const expressionRows = [
  ['我很焦虑','I am experiencing anxiety.','I feel worried.','日常口语中更直接，也更容易让对方理解。','表达情绪'],
  ['我筋疲力尽','I am completely exhausted.','I am very tired.','tired 更高频，已经足够表达大部分日常疲惫。','下班后'],
  ['我对此感到困惑','I am confused regarding this matter.','I do not understand this.','直接说不理解，比抽象名词更清楚。','学习或工作'],
  ['请稍等片刻','Please wait for a brief moment.','Please wait a minute.','wait a minute 是高频固定表达。','服务场景'],
  ['我会考虑一下','I will take it into consideration.','I will think about it.','think about 是自然、通用的口语搭配。','做决定'],
  ['我不同意这个观点','I am not in agreement with this opinion.','I do not agree with this.','使用动词 agree，比名词结构短而自然。','讨论'],
  ['这个价格超出预算','The price exceeds my budget.','It costs too much for me.','用 cost 和 too much 更口语化。','购物'],
  ['请提供更多信息','Please provide additional information.','Please tell me more.','tell me more 简单、友好、自然。','询问'],
  ['这个问题很复杂','This issue is highly complicated.','This problem is not easy.','使用常见词 problem 和 easy。','工作讨论'],
  ['我们需要立即行动','We need to take immediate action.','We need to do something now.','用 do something now 更直接。','紧急情况'],
  ['我无法参加会议','I will be unable to attend the meeting.','I cannot join the meeting.','join 是常见口语动词。','工作'],
  ['这取决于具体情况','It is dependent upon the circumstances.','It depends.','It depends 已能完整表达核心意思。','回答问题'],
  ['我没有足够时间','I have insufficient time.','I do not have enough time.','enough 是高频且自然的表达。','时间管理'],
  ['我很期待见到你','I am looking forward to encountering you.','I cannot wait to see you.','更像朋友之间真实会说的话。','社交'],
  ['请保持联系','Please maintain communication with me.','Please keep in touch.','keep in touch 是固定口语表达。','告别'],
  ['我犯了一个错误','I committed an error.','I made a mistake.','make a mistake 是最常见的搭配。','道歉'],
  ['这让我很失望','This causes me great disappointment.','This makes me sad.','简单动词 make 能清楚表达影响。','情绪表达'],
  ['我们取得了进展','We have achieved significant progress.','We are doing better now.','更适合轻松的日常沟通。','复盘'],
  ['我需要你的协助','I require your assistance.','I need your help.','need help 比 require assistance 常用得多。','求助'],
  ['请确认你收到了','Please acknowledge receipt.','Please tell me when you get it.','具体说明动作，对非母语者也更清楚。','发送文件'],
  ['我会尽快回复','I will respond at my earliest convenience.','I will get back to you soon.','get back to you 是自然职场口语。','工作消息'],
  ['我们需要重新安排','We need to reschedule the arrangement.','We need to change the time.','change the time 简单且不会造成误解。','约时间'],
  ['我对此不确定','I possess uncertainty about this.','I am not sure about this.','not sure 是最常见表达。','讨论'],
  ['这个方法有效','This method is highly effective.','This works well.','works well 简短自然。','评价方法'],
  ['这不值得','This is not worthwhile.','It is not worth it.','not worth it 是常用固定表达。','做选择'],
  ['让我来处理','Allow me to handle this matter.','Let me take care of it.','take care of it 口语自然。','主动帮忙'],
  ['不要误会我','Please do not misunderstand my intention.','Do not get me wrong.','固定口语表达，语气自然。','澄清'],
  ['我完全理解','I have a comprehensive understanding.','I understand.','没有必要增加抽象名词。','回应'],
  ['我无能为力','There is nothing within my capability.','There is nothing I can do.','高频词组合，意思清楚。','解释限制'],
  ['我们保持简单吧','Let us avoid unnecessary complexity.','Let us keep it simple.','直接表达核心行动。','团队协作'],
  ['这让我想起一件事','This brings a matter to my recollection.','That reminds me of something.','remind me of 是自然搭配。','聊天'],
  ['我不是故意的','It was not my intention.','I did not mean to do that.','用动作说明更真诚直接。','道歉'],
  ['请随意','Please proceed according to your preference.','Do what you like.','简单词即可表达选择自由。','日常交流'],
  ['我赶时间','I am currently under time pressure.','I am in a hurry.','in a hurry 是高频固定表达。','出行'],
  ['这说得通','This is logically coherent.','That makes sense.','口语中最常见的认可表达。','讨论'],
  ['没什么大不了','This is not a matter of significance.','It is not a big deal.','自然安慰用语。','安慰'],
  ['我会想办法的','I will identify a suitable solution.','I will find a way.','find a way 简单有力。','解决问题'],
  ['我们意见一致','Our perspectives are aligned.','We agree.','一个常用动词足够表达。','工作讨论'],
  ['我最近很忙','I have been occupied recently.','I have been busy lately.','busy 是最自然的日常词。','寒暄'],
  ['我需要休息一下','I require a period of rest.','I need a break.','need a break 是常见搭配。','工作学习'],
  ['请说重点','Please communicate the essential information.','Please get to the point.','固定表达，直接清楚。','会议'],
  ['我支持你的决定','I am supportive of your decision.','I support your choice.','使用动词 support 更简洁。','鼓励'],
  ['我会准时到','I will arrive punctually.','I will be there on time.','on time 更常见，也更容易使用。','约会'],
  ['这不是我的强项','This is not an area of my expertise.','I am not very good at this.','用 good at 直白表达能力。','自我介绍'],
  ['情况正在好转','The situation is demonstrating improvement.','Things are getting better.','get better 是核心高频搭配。','近况'],
  ['我不想打扰你','I do not wish to cause a disturbance.','I do not want to bother you.','自然礼貌的日常表达。','请求前'],
  ['你能具体一点吗','Could you provide greater specificity?','Can you be more clear?','用 clear 表达更易理解。','澄清'],
  ['我会记住的','I will retain this information.','I will remember that.','remember 是日常高频词。','回应提醒'],
  ['这不是重点','This is not the primary consideration.','That is not the point.','not the point 简短自然。','讨论'],
  ['我们一步一步来','Let us proceed in a gradual manner.','Let us take it step by step.','常用固定表达，语气平稳。','学习或项目'],
];

const expressions = expressionRows.map(([chinese, complex, simple, reason, scene], index) => ({
  id: index + 1, chinese, complex, simple, reason, scene,
}));

const sentenceGroups = {
  '打招呼': [
    ['How are you doing?','你最近怎么样？','How is it going?'],['Good to see you.','很高兴见到你。','Nice to see you.'],
    ['What have you been up to?','你最近在忙什么？','What is new?'],['It has been a while.','好久不见。','Long time no see.'],
    ['How is your day going?','你今天过得怎么样？','How is your day?'],['Have a good one.','祝你今天愉快。','Have a great day.'],
    ['See you around.','回头见。','See you later.'],['Take care.','保重。','Have a safe trip.'],
    ['Thanks for coming.','谢谢你来。','Glad you came.'],['Welcome back.','欢迎回来。','Good to have you back.'],
    ['How was your weekend?','你周末过得怎么样？','Did you have a good weekend?'],['I am glad you are here.','很高兴你来了。','Good to have you here.'],
  ],
  '购物': [
    ['How much is this?','这个多少钱？','What does this cost?'],['Do you have this in a larger size?','有更大一码吗？','Is there a larger one?'],
    ['I am just looking.','我只是看看。','I am looking around.'],['Can I try this on?','我可以试穿吗？','May I try it on?'],
    ['I will take it.','我要这个。','I would like to buy this.'],['Can I pay by card?','可以刷卡吗？','Do you take cards?'],
    ['Do you have anything cheaper?','有便宜一点的吗？','Is there a cheaper one?'],['Where can I find this?','我在哪里能找到这个？','Where is this?'],
    ['Can I return this?','这个可以退吗？','Can I bring this back?'],['Is this on sale?','这个打折吗？','Is there a discount?'],
    ['Could I get a bag?','可以给我一个袋子吗？','Can I have a bag?'],['That is all, thanks.','就这些，谢谢。','That is everything.'],
  ],
  '点餐': [
    ['A table for two, please.','请给我们一张两人桌。','We need a table for two.'],['Could I see the menu?','可以看一下菜单吗？','Can I have the menu?'],
    ['What do you recommend?','你推荐什么？','What is good here?'],['I would like this, please.','我想要这个。','I will have this.'],
    ['No ice, please.','请不要冰。','Without ice, please.'],['Can I get this to go?','这个可以打包吗？','Can I take this away?'],
    ['Could we get the check?','请结账。','Can we have the bill?'],['Is this spicy?','这个辣吗？','Is it hot?'],
    ['I am ready to order.','我可以点餐了。','We are ready.'],['Can I have some water?','可以给我一些水吗？','Water, please.'],
    ['This is really good.','这个真的很好吃。','I really like this.'],['Could you leave out the cheese?','可以不放奶酪吗？','No cheese, please.'],
  ],
  '机场': [
    ['Where is the check-in desk?','值机柜台在哪里？','Where can I check in?'],['Can I see your passport?','我可以看一下你的护照吗？','May I see your passport?'],
    ['I have one bag to check.','我有一件行李要托运。','I need to check one bag.'],['Where is my gate?','我的登机口在哪里？','Which gate is mine?'],
    ['Is the flight on time?','航班准时吗？','Is there a delay?'],['When does boarding start?','什么时候开始登机？','What time do we board?'],
    ['Where is baggage claim?','行李领取处在哪里？','Where do I get my bag?'],['I have a connecting flight.','我要转机。','I need to make a connection.'],
    ['Can I change my seat?','我可以换座位吗？','Is another seat available?'],['My bag is missing.','我的行李不见了。','I cannot find my bag.'],
    ['How long is the flight?','飞行时间有多长？','How many hours is the flight?'],['Is there Wi-Fi on the plane?','飞机上有无线网络吗？','Does the plane have Wi-Fi?'],
  ],
  '工作': [
    ['Can we talk for a minute?','我们能聊一分钟吗？','Do you have a minute?'],['I will send it today.','我今天会发过去。','You will get it today.'],
    ['Let us keep it simple.','我们保持简单吧。','Let us not make it hard.'],['What is the next step?','下一步是什么？','What do we do next?'],
    ['I need more time.','我需要更多时间。','Can I have more time?'],['That works for me.','这对我来说可以。','That is fine with me.'],
    ['Can you check this?','你能检查一下吗？','Can you look at this?'],['I agree with you.','我同意你。','You are right.'],
    ['Let us meet tomorrow.','我们明天开会吧。','Can we meet tomorrow?'],['I will get back to you.','我会回复你。','I will reply soon.'],
    ['We are on the same page.','我们理解一致。','We agree on this.'],['Could you explain that again?','你能再解释一次吗？','Can you say that again?'],
    ['I am working on it.','我正在处理。','I am doing it now.'],['We need to make a decision.','我们需要做决定。','We need to decide.'],
  ],
  '情绪表达': [
    ['I feel great today.','我今天感觉很好。','I am doing well today.'],['I am a little worried.','我有点担心。','I feel a bit worried.'],
    ['I need a break.','我需要休息一下。','I need to rest.'],['That made me happy.','那让我很开心。','I am happy about that.'],
    ['I am not sure how I feel.','我不确定自己的感受。','I do not know how I feel.'],['I am proud of you.','我为你骄傲。','You did a great job.'],
    ['I feel much better now.','我现在感觉好多了。','I am better now.'],['I am having a hard day.','我今天过得不太好。','Today is hard for me.'],
    ['Do not worry about it.','别担心。','It is okay.'],['I am excited about this.','我对此很兴奋。','I cannot wait.'],
    ['I feel left out.','我感觉被冷落了。','I feel alone here.'],['I am happy for you.','我替你开心。','That is great for you.'],
  ],
  '手机网络': [
    ['What is the Wi-Fi password?','无线网络密码是什么？','Can I have the Wi-Fi password?'],['My phone is almost dead.','我的手机快没电了。','My battery is low.'],
    ['Do you have a charger?','你有充电器吗？','Can I use your charger?'],['The internet is slow.','网络很慢。','The Wi-Fi is slow.'],
    ['Can you send me the link?','你能把链接发给我吗？','Please share the link.'],['I did not get your message.','我没有收到你的消息。','Your message did not come through.'],
    ['Let me check my phone.','让我看一下手机。','I will check on my phone.'],['Can we do a video call?','我们可以视频通话吗？','Can we call online?'],
    ['Please turn off your phone.','请关闭手机。','Please switch your phone off.'],['I will share the photo.','我会分享照片。','I will send the photo.'],
    ['The app is not working.','这个应用不能用了。','The app does not work.'],['I need to update the app.','我需要更新应用。','The app needs an update.'],
  ],
  '自我介绍': [
    ['My name is Tian.','我叫天天。','I am Tian.'],['I am from China.','我来自中国。','I come from China.'],
    ['I work in design.','我从事设计工作。','I am a designer.'],['I am learning English.','我正在学英语。','I study English.'],
    ['I like reading and writing.','我喜欢阅读和写作。','I enjoy books and writing.'],['I live in Shanghai.','我住在上海。','My home is in Shanghai.'],
    ['I started this year.','我是今年开始的。','I began this year.'],['I am here to learn.','我是来学习的。','I came here to learn.'],
    ['Nice to meet you.','很高兴认识你。','Good to meet you.'],['I run a small business.','我经营一家小公司。','I have a small business.'],
    ['I make videos online.','我在网上做视频。','I create online videos.'],['I am interested in simple English.','我对简单英语感兴趣。','I like simple English.'],
    ['Let me tell you about myself.','让我介绍一下自己。','Here is a little about me.'],['I hope we can learn together.','希望我们可以一起学习。','Let us learn together.'],
  ],
};

const dailySentences = Object.entries(sentenceGroups).flatMap(([category, rows]) =>
  rows.map(([english, chinese, alternative]) => ({ category, english, chinese, scene: category, alternative }))
).slice(0, 100).map((item, index) => ({ id: index + 1, ...item }));

const readings = [
  ['Start Small',`Many people want to make a big change. They make a big plan, but they stop after a few days. A small start is often better. Read one page. Learn five words. Walk for ten minutes. Small work is easy to begin and easy to do again. When you do it every day, it becomes part of your life. You do not need to be great on day one. You only need to start and keep going.`,`很多人想做出巨大的改变。他们制定宏大的计划，却在几天后停止。小小的开始往往更好。读一页书，学五个词，走十分钟。小任务容易开始，也容易再次去做。当你每天坚持，它就会成为生活的一部分。第一天不必表现完美，你只需要开始并继续。`,['start','small','keep going']],
  ['Make One Useful Video',`You do not need a perfect camera to make a useful video. Start with one clear idea. Think about one problem your viewer has. Then share one simple answer. Speak slowly and use easy words. Good light and clear sound help, but the idea is still the most important part. Make the video, share it, and learn from the result. Your next video can be better.`,`做一个有用的视频并不需要完美的相机。从一个清楚的想法开始。想想观众遇到的一个问题，然后分享一个简单答案。说慢一点，用简单词。好的光线和清楚的声音会有帮助，但想法仍然最重要。做出来、分享出去，再从结果中学习。下一个视频可以更好。`,['video','clear','share']],
  ['Read for Ten Minutes',`Reading every day can change how you think. You do not need to read for hours. Ten quiet minutes can be enough. Put your phone away and choose a book you like. Do not stop for every new word. Try to understand the main idea first. After you read, write one thing you remember. This small practice helps you learn and think more clearly.`,`每天阅读可以改变你的思考方式。你不需要读上几个小时，安静地读十分钟就可能足够。把手机放到一边，选一本你喜欢的书。不要因为每个生词停下来，先试着理解主要意思。读完后写下一件你记得的事。这个小练习能帮助你学习，也能让思路更清楚。`,['read','remember','idea']],
  ['Learn by Using',`A word becomes useful when you use it. Seeing a word in a list is only the first step. Say it in a sentence. Write it in a message. Use it when you talk to a friend. You may make a mistake, and that is okay. Each time you use the word, it becomes easier to remember. English grows through use, not only through study.`,`一个词在被使用时才会真正有用。在词表里看到它只是第一步。把它说进句子里，写进消息里，和朋友交谈时用出来。你可能会犯错，这没关系。每用一次，这个词就更容易被记住。英语能力来自使用，而不只是学习。`,['word','use','mistake']],
  ['A Clear Morning Plan',`A good morning does not need many rules. Choose three things that matter today. Put the most important one first. Start before you check every message on your phone. Work for a short time, then take a break. A clear plan gives your mind less to worry about. At the end of the day, look at what you finished.`,`美好的早晨不需要很多规则。选出今天重要的三件事，把最重要的一件放在前面。在查看手机上的所有消息之前先开始工作。工作一小段时间，然后休息。清楚的计划能减少大脑的担忧。一天结束时，看看自己完成了什么。`,['morning','plan','important']],
  ['Share What You Learn',`You can learn more by sharing what you know. After you read a book or try a new idea, explain it in simple words. You can write a short note or make a small video. When you share, you find the parts you do not fully understand. Other people may also give you new ideas. Teaching is not only for experts. It is a way to learn.`,`分享你知道的东西，能让你学得更多。读完一本书或尝试一个新想法后，用简单的话解释它。你可以写一则短笔记，也可以做一个小视频。分享时，你会发现自己还没有完全理解的部分。别人也可能给你新想法。教学不只是专家的事，它也是一种学习方式。`,['share','explain','learn']],
  ['Do Less, Finish More',`A long task list can make you feel busy, but it may not help you finish important work. Choose fewer things. Give each thing enough time. Turn off messages when you need to focus. Finish one small part before you move to the next. Doing less does not mean you care less. It means you give your best time to work that matters.`,`很长的任务清单会让你感觉忙碌，却不一定帮助你完成重要工作。少选几件事，给每件事足够时间。需要专注时关闭消息。完成一个小部分后再进行下一项。少做不代表不在乎，而是把最好的时间交给真正重要的工作。`,['finish','focus','matter']],
  ['Keep a Learning Note',`Your learning note does not need to look beautiful. It needs to help you remember. Write the date and one question at the top. Add a few useful ideas in your own words. Then write one action you can take. Look at the note again after a week. A simple note can turn information into something you can use.`,`学习笔记不需要看起来很漂亮，它需要帮助你记忆。在顶部写下日期和一个问题，用自己的话加入几个有用的想法，再写下一个可以采取的行动。一周后重新看这篇笔记。简单的笔记可以把信息变成你能使用的东西。`,['note','question','action']],
  ['Your First One Hundred Readers',`Do not worry about reaching everyone online. Think about your first one hundred readers. What do they want to learn? What problem can you help them solve? Make clear and useful work for these people. Listen to their questions. Their questions can show you what to make next. A small group that cares is more useful than a large group that does not listen.`,`不要担心要在网上触达所有人，先想想你的前一百位读者。他们想学什么？你能帮助他们解决什么问题？为这些人做清楚、有用的内容，并听听他们的问题。这些问题会告诉你下一步该做什么。一个真正关心你内容的小群体，比一个不关注的大群体更有用。`,['reader','online','useful']],
  ['Better English, One Day at a Time',`You do not need every English word. You need words that help you live, work, and connect with people. Learn a small group of useful words first. Read easy stories and listen to clear speech. Use the same words in many ways. Some days will feel slow, but slow learning is still learning. Keep going, one day at a time.`,`你不需要掌握每一个英语单词。你需要的是能帮助你生活、工作和与人连接的词。先学一小组实用词，读简单故事，听清楚的表达，并用多种方式反复使用同一批词。有些日子会感觉进展很慢，但慢慢学习仍然是学习。一天一天，继续前进。`,['English','useful','day']],
];

const readingData = readings.map(([title, english, chinese, keywords], index) => ({
  id: index + 1, title, english, chinese, keywords, level: 'Level 1',
}));

writeFileSync(new URL('words.json', out), JSON.stringify(words, null, 2));
writeFileSync(new URL('expressions.json', out), JSON.stringify(expressions, null, 2));
writeFileSync(new URL('daily-sentences.json', out), JSON.stringify(dailySentences, null, 2));
writeFileSync(new URL('readings.json', out), JSON.stringify(readingData, null, 2));

console.log({ words: words.length, expressions: expressions.length, dailySentences: dailySentences.length, readings: readingData.length });
