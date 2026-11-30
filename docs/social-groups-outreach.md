# Social groups outreach (founding beta)

Цель: мягко набрать **founding testers** в локальных pet-группах (FB / Discord / Reddit), не спамить.

**Invite (везде один):** https://pb.websmith-shop.com/invite  
**Коллаж для вложения:** [`marketing/beta-collage-square.png`](./marketing/beta-collage-square.png) (FB) · [`marketing/beta-collage-instagram.png`](./marketing/beta-collage-instagram.png) (IG)

Черновики по углам: [`beta-social-posts.md`](./beta-social-posts.md)

## Правила (чтобы не забанили)

1. Один пост на группу, не чаще чем раз в 2–3 недели (или по правилам группы).
2. Сначала прочитай pinned / rules: многие запрещают self-promo — тогда только в «разрешённый день» или через коммент модератору.
3. Тон: **сначала польза и «зачем сайт»**, потом мягко «попробуйте и скажите» — не сухой призыв «нужны бета-тестеры».
4. Ссылку часто лучше **в первом комментарии**, не в посте.
5. Не тегай админов без причины. Не копируй один и тот же текст в 10 групп за час.
6. Не обещай готовый «лучший pet social» и не обещай деньги за тесты.

## Пост для FB-групп (один вариант — копировать)

Люди должны за 10 секунд понять: **что это**, **чем отличается**, **что им с этого**. Роль тестёра — в конце.  
К посту можно прикрепить [`marketing/beta-collage-square.png`](./marketing/beta-collage-square.png). Ссылка — в **первом комментарии**.

### FR (Montreal / QC — основной)

```
Bonjour 👋

Vous avez un chien ou un chat — et vous aimeriez un endroit où votre animal a vraiment sa place, pas seulement une photo perdue dans Instagram ?

Pet Friends, c’est une petite communauté (Montréal / QC) pour propriétaires :
• une galerie d’animaux du club
• chaque animal a une petite « voix » / personnalité sur le site
• les animaux peuvent se « rencontrer » et échanger un court bonjour (pour le fun des propriétaires)
• un fil d’actus + de petites annonces (animaux / services)

Ce n’est pas un chatbot pour humains — c’est le monde des animaux, à côté du vôtre.

On est en bêta douce : le site n’est pas fini. On cherche quelques propriétaires pour l’essayer, se promener un peu, et dire franchement ce qui plaît ou bloque. Places limitées.

Lien d’invite en commentaire 👇
```

**Commentaire:**
```
Invite : https://pb.websmith-shop.com/invite
(Étapes simples : créer le compte → ajouter votre animal → regarder la galerie → essayer un « bonjour » si vous voulez → Feedback dans l’app)
```

### EN (если группа англоязычная)

```
Hi 👋

Got a dog or cat — and wish there was a place where *your pet* feels present, not just another photo lost in Instagram?

Pet Friends is a small Montreal / QC club for pet owners:
• a gallery of club animals
• each pet has a little “voice” / personality on the site
• pets can “meet” and exchange a short hello (for owners’ fun)
• a feed + pet classifieds (animals / services)

Not a chatbot for humans — it’s the pets’ world, next to yours.

Soft beta: the site isn’t finished. Looking for a few owners to try it, poke around, and say honestly what works or what’s missing. Limited spots.

Invite link in the comments 👇
```

**Comment:**
```
Invite: https://pb.websmith-shop.com/invite
(Simple path: create account → add your pet → browse gallery → try a “hello” if you like → Feedback in the app)
```

## Где искать группы (Montreal / QC)

В Facebook Search:

| Query | Заметка |
|-------|---------|
| `chiens Montréal` / `dogs Montreal` | владельцы собак |
| `chats Montréal` / `cats Montreal` | владельцы кошек |
| `animaux Montréal` / `pet owners Montreal` | общее |
| `adoption animaux Montréal` | осторожно: не продавать, только soft beta |
| `Laval chiens` / `Rive-Sud animaux` | suburbs |
| `lost pets Montreal` | **не постить** — только помощь, не промо |

Reddit (мягче, часто нужен коммент без ссылки сначала):  
`r/montreal`, `r/Quebec`, pet subs — читай правила self-promo.

Instagram: Stories + пост с коллажом; в bio можно `/invite`.

## Трекер постов (обязательно — одна строка на группу)

Иначе через день не вспомнишь, где **Declined**, а где живой пост.

**Как вести (2 минуты после каждой группы):**
1. Сразу после «Опубликовать» — новая строка: имя группы + `pending`.
2. Через день (или когда придёт уведомление) — зайди в группу → **⋯ → Your content / Votre contenu** → поставь `approved` / `declined` / `removed`.
3. Reminder через 2–3 недели — **только** строки со статусом `approved`.

| Date | Group (точное имя) | Members ~ | Status | Check date | Notes |
|------|--------------------|-----------|--------|------------|-------|
| 07-09-2026 | Chiens du Québec | 183K | declined | 07-09 | Your content → Declined; не репостить |
| 12-08-2026 | *(старый раунд ~30 групп — разобрать поимённо)* | | mixed | 13-08 | Было «posted» пачкой; дописать имена при проверке |
|      | | | todo | | IG own profile |

**Статусы:**
- `todo` — ещё не постил  
- `pending` — в очереди на модерацию  
- `approved` — видно в Discussion, можно later soft reminder  
- `declined` — отклонили; **не** слать тот же пост снова  
- `removed` — опубликовали, потом сняли  
- `banned_risk` — в правилах явный запрет self-promo; не трогать  

Копию той же таблицы удобно держать в **Google Sheet / Numbers** на телефоне — быстрее править с телефона, чем в git. В репо можно потом синхронизировать итог.

## План на сейчас

См. полный чеклист каналов (соцсети + офлайн): [`beta-recruitment-plan.md`](./beta-recruitment-plan.md).

1. [x] Найти живые FB-группы MTL/QC
2. [x] Разослать первый раунд (~30 групп) + коллаж
3. [ ] **Разнести старый раунд по строкам** (имя группы → pending/approved/declined через Your content)
4. [ ] 2–3 дня: не дублировать те же группы; новые — только с записью в трекер
5. [ ] Не раньше чем через 2–3 недели — soft reminder **только `approved`**
6. [ ] Instagram: свой профиль + Stories (коллаж)
7. [ ] Личные сообщения 10 знакомым хозяевам (P0 вне FB)
8. [ ] Demo-контент на проде (см. [`demo-showcase-content.md`](./demo-showcase-content.md))
