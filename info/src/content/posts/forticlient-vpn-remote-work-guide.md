---
title: "FortiClient VPN 재택근무 접속, SSL VPN이 안 된다면 IPsec으로 바뀐 겁니다"
description: "FortiOS 7.6.3부터 포티게이트 SSL VPN 터널 모드가 IPsec VPN으로 바뀌었습니다. 회사 FortiClient 접속이 갑자기 안 될 때 확인할 것과 KISA 재택근무 보안 수칙을 함께 정리했습니다."
date: 2027-01-08
thumbnail: /info/thumbnails/forticlient-vpn-remote-work-guide.png
tags: ["use-cases"]
cta: "회사 VPN과 별개로 개인 기기 보호가 필요하다면 가격부터 비교해 보세요"
---

회사에서 FortiClient로 접속하던 SSL VPN이 어느 날 연결되지 않는다면, 회사 장비가 FortiOS 7.6.3 이상으로 올라가면서 접속 방식이 IPsec VPN으로 바뀌었을 가능성이 큽니다. 포티넷 릴리스 노트는 7.6.3부터 SSL VPN 터널 모드가 IPsec VPN으로 대체되고, 모든 포티게이트 모델에 해당한다고 밝힙니다.

이 경우 사용자가 스스로 우회할 방법을 찾기보다 IT 담당자가 주는 새 접속 설정을 받는 것이 맞습니다.

> **3줄 요약**
> - FortiOS 7.6.3부터 SSL VPN 터널 모드는 GUI·CLI에서 사라지고 설정도 넘어오지 않습니다.
> - 대신 IPsec VPN이 TCP 443 포트로 동작할 수 있어 방화벽 통과 문제를 줄였습니다.
> - IPsec over TCP를 쓰려면 FortiClient 7.4.1 이상이 필요합니다.

## 무엇이 바뀌었나요?

포티넷 문서에 따르면 FortiOS 7.6.3부터 독자 방식이던 SSL VPN 터널 모드는 표준 기반 IPsec VPN 터널로 바뀌었습니다. 기존 SSL VPN 터널 모드 설정은 업그레이드할 때 옮겨지지 않으므로, 회사는 업그레이드 전에 IPsec으로 설정을 옮겨야 원격 접속이 끊기지 않는다고 안내합니다.

브라우저로 접속하던 SSL VPN 웹 모드는 "에이전트리스 VPN"이라는 이름으로 남지만, 포티게이트 40F, 60F, 90G 등 일부 소형 모델에서는 이 기능도 빠졌습니다.

| 항목 | FortiOS 7.6.2 이하 | FortiOS 7.6.3 이상 |
|---|---|---|
| SSL VPN 터널 모드 | 지원 | 지원 안 함 |
| SSL VPN 웹 모드 | 지원 | 에이전트리스 VPN(일부 모델 제외) |
| 원격 접속 권장 방식 | SSL VPN 또는 IPsec | IPsec VPN(TCP 443 가능) |
| FortiClient 요구 버전 | 해당 없음 | IPsec over TCP는 7.4.1 이상 |

출처: [FortiOS 7.6.3 릴리스 노트](https://docs.fortinet.com/document/fortigate/7.6.3/fortios-release-notes/173430), [SSL VPN에서 IPsec 전환 안내](https://docs.fortinet.com/document/fortigate/7.6.3/administration-guide/155142/ssl-vpn-tunnel-mode-to-ipsec-vpn-migration-new), 2026년 12월 11일 확인

## 집에서 연결이 안 될 때 확인할 것은?

1. FortiClient 버전: IPsec over TCP는 FortiClient 7.4.1 이상에서 지원된다고 포티넷이 밝혔습니다. 회사가 배포한 최신 버전인지 확인하세요.
2. 접속 유형: 기존 "SSL-VPN" 항목 대신 "IPsec VPN" 항목으로 새 연결을 만들어야 할 수 있습니다. 서버 주소와 인증 정보는 IT 부서 안내를 따르세요.
3. 개인 VPN 충돌: 개인용 VPN을 켠 상태라면 끄고 다시 시도하세요. 두 VPN 동시 사용 문제는 [VPN 두 개 동시 사용 글](/info/vpn-double-app-conflict-guide/)에 정리돼 있습니다.

IPsec은 원래 UDP 500, 4500 포트를 쓰는데, 포티넷은 이 포트가 통신사나 CGNAT 환경에서 막힐 때를 대비해 TCP 443으로 보내는 설정을 제공한다고 설명합니다. 두 방식의 차이는 [SSL VPN과 IPsec VPN 비교 글](/info/ssl-vpn-vs-ipsec-vpn-guide/)에서 다룹니다.

## 재택근무 보안 수칙은 무엇인가요?

한국인터넷진흥원(KISA)은 2020년 3월 30일 재택·원격근무 정보보호 6대 실천 수칙을 냈습니다. 사용자 수칙은 개인 PC 최신 보안 업데이트, 백신 업데이트와 검사, 가정용 공유기 비밀번호 설정과 카페 와이파이·공용 PC 사용 자제, 회사 메일 사용, 불필요한 웹사이트 이용 자제, 출처가 의심스러운 파일 다운로드 금지입니다.

보안관리자 수칙에는 사내 보안정책에 따른 VPN 사용 권장, 원격근무시스템 접속 때 비밀번호 외 OTP 등 2차 인증, 10~30분 부재 시 네트워크 차단 권장이 들어 있습니다. 출처: [KISA 보호나라](https://www.boho.or.kr/kr/bbs/view.do?bbsId=B0000127&categoryCode&menuNo=205021&nttId=35319)

## 개인 VPN으로 회사 VPN을 대신할 수 있나요?

대신할 수 없습니다. 회사 VPN은 사내망으로 들어가는 통로이고, 개인 VPN은 내 통신을 VPN 업체 서버까지 보호하는 통로라 목적지가 다릅니다. 자세한 비교는 [재택근무 VPN 회사용·개인용 비교 글](/info/remote-work-vpn-company-vs-personal/)을 참고하세요. 회사 PC에 허가받지 않은 프로그램을 설치하는 것도 사내 규정 위반이 될 수 있습니다.

## 자주 묻는 질문

**Q. FortiClient VPN 무료 버전도 IPsec을 쓰나요?**
A. 버전마다 메뉴가 다를 수 있습니다. 회사가 지정한 버전과 설정을 쓰는 것이 안전합니다.

**Q. 카페 와이파이에서 회사 VPN에 접속해도 되나요?**
A. KISA 수칙은 사설 와이파이에서의 재택근무를 자제하라고 권합니다. 휴대폰 데이터를 쓰는 편이 낫습니다.

**Q. 연결은 되는데 사내 사이트가 안 열려요.**
A. 접근 권한이나 DNS 설정 문제일 수 있으니 IT 부서에 접속 로그와 함께 문의하세요.

## 결론

FortiClient SSL VPN이 안 된다면 회사 장비 업그레이드로 IPsec VPN 전환이 이뤄졌는지 먼저 IT 부서에 확인하세요. 새 설정을 받은 뒤에는 KISA 수칙대로 공유기 비밀번호와 2차 인증부터 점검하는 것이 좋습니다. 업무 외 개인 기기 보호용 VPN이 필요하다면 [NordVPN 현재 가격 보기](https://lpweb.kr/click.php?m=nordvpn2&a=A100710018&l=0000&u_id=vpninfobodyforticlientvpnremoteworkguide)를 참고하세요.
