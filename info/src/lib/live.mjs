// 글 date 가 빌드 시각보다 미래면 아직 공개하지 않는다(예약 발행). 매일 예약 빌드(deploy.yml schedule)가 공개한다.
export const isLive = (post) => post.data.date.valueOf() <= Date.now();
