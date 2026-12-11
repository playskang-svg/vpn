---
title: "VPN 서버 주소 어디서 찾나요? 노드VPN·프로톤VPN 수동 설정 정보 확인법"
description: "수동 VPN 설정의 서버 주소는 VPN 업체 계정 페이지에서 받습니다. 노드VPN은 Nord Account의 서버 추천 탭에서 호스트명(예: us8360.nordvpn.com)을, 프로톤VPN은 다운로드 메뉴에서 설정 파일을 받습니다."
date: 2027-01-05
thumbnail: /info/thumbnails/vpn-server-address-find-guide.png
tags: ["device-setup", "troubleshooting"]
cta: "수동 설정까지 지원하는 VPN, 가격부터 비교해 보시겠어요?"
---

VPN 서버 주소는 VPN 업체 계정 페이지의 '수동 설정' 메뉴에서 찾습니다. 노드VPN은 Nord Account에서 NordVPN, 고급 설정, '수동으로 설정' 순서로 들어가 서버 추천 탭의 호스트명을 복사하고, 프로톤VPN은 계정 페이지의 다운로드 메뉴에서 설정 파일을 받습니다(2026년 12월 11일 공식 고객센터 기준).

이때 쓰는 아이디·비밀번호는 평소 로그인 비밀번호와 다릅니다. 이 차이를 모르면 '인증 실패'가 뜹니다.

> **3줄 요약**
> - 서버 주소는 IP나 도메인 형태이며 업체 계정 페이지에서 받습니다.
> - 노드VPN·프로톤VPN 모두 수동 연결용 '서비스 자격 증명'이 따로 있습니다.
> - 프로톤VPN의 예전 OpenVPN 설정 파일은 2026년 2월 28일 이후 작동하지 않습니다.

## 서버 주소는 어떤 모양인가요?

노드VPN 고객센터는 VPN 서버 주소를 서버의 위치를 가리키는 호스트명이며, IP 주소나 도메인 이름 형태라고 설명합니다. 예시로 든 미국 추천 서버 호스트명은 us8360.nordvpn.com입니다.

| 업체 | 주소 확인 위치 | 로그인 정보 |
|---|---|---|
| 노드VPN | Nord Account, 수동 설정, 서버 추천 탭 | 서비스 자격 증명 탭 |
| 노드VPN(특정 서버) | 같은 메뉴, OpenVPN 설정 파일 탭 | 서비스 자격 증명 탭 |
| 프로톤VPN | account.protonvpn.com, 다운로드 | OpenVPN 전용 사용자명·암호 |

출처: [NordVPN: 서버 이름·주소 찾기](https://support.nordvpn.com/hc/en-us/articles/19646487549585-How-to-find-servers-name-or-address-of-VPN), [Proton VPN: OpenVPN 설정 파일 받기](https://protonvpn.com/support/vpn-config-download) (2026년 12월 11일 확인)

## 노드VPN에서는 어떻게 찾나요?

1. Nord Account에 로그인해 NordVPN을 누릅니다.
2. 고급 설정까지 내려가 '수동으로 NordVPN 설정'을 누릅니다.
3. 서버 추천 탭에서 내 위치 기준 추천 서버 호스트명을 복사합니다.
4. 고급 필터로 서버 유형과 보안 프로토콜을 바꿀 수 있습니다.

IKEv2나 OpenVPN을 수동으로 연결할 때는 같은 화면의 서비스 자격 증명 탭에 있는 사용자 이름과 비밀번호를 씁니다. 윈도우 수동 IKEv2 안내도 이 호스트명을 '인터넷 주소' 칸에 넣으라고 설명합니다.

## 프로톤VPN에서는 어떻게 찾나요?

프로톤은 서버 주소를 직접 입력하기보다 설정 파일을 내려받는 방식입니다. 계정 페이지의 다운로드 메뉴에서 OpenVPN 설정 파일을 고르고, 플랫폼(기기 종류), 프로토콜(UDP 권장, 느리면 TCP), 국가나 개별 서버를 선택해 받습니다.

공식 안내는 플랫폼을 잘못 고르면 DNS 유출 위험이 있다고 강조합니다. OpenVPN 사용자명과 암호도 프로톤 계정 비밀번호와 다릅니다.

프로톤 공식 블로그는 예전 OpenVPN 설정 파일이 2026년 2월 28일 이후 작동하지 않는다며 새 파일을 받으라고 공지했습니다. 오래전에 받은 파일이라면 다시 받아야 합니다.

## 주소를 넣었는데 연결이 안 되면?

가장 흔한 원인은 계정 비밀번호를 넣은 경우입니다. 수동 연결은 서비스 자격 증명을 써야 합니다. 오류 691이나 AUTH_FAILED가 뜬다면 [VPN 인증 실패 원인과 해결](/info/vpn-authentication-failed-fix/)을 보세요.

윈도우에서 809·13806 같은 오류가 뜨면 [윈도우 VPN 연결 실패 오류 해결](/info/windows-vpn-error-809-691-fix/)을, 인증서 오류라면 [VPN 인증서 오류, 날짜·시간부터 확인](/info/vpn-certificate-date-time-error-fix/)을 참고하세요.

## 수동 설정은 언제 필요한가요?

업체 앱을 설치할 수 없는 기기에서 필요합니다. 공유기, 일부 리눅스 기기, 회사 정책상 앱 설치가 막힌 PC, 아이패드 수동 구성 등이 해당합니다. 아이패드는 [아이패드 VPN 설정 방법](/info/ipad-vpn-setup-guide/)에, 공유기는 [공유기 VPN 설정](/info/router-vpn-setup-guide/)에 정리했습니다.

앱을 쓸 수 있다면 앱이 서버 선택과 갱신을 알아서 해 주므로 더 간단합니다. [NordVPN 현재 가격 보기](https://lpweb.kr/click.php?m=nordvpn2&a=A100710018&l=0000&u_id=vpninfobodyvpnserveraddressfindguide)

## 자주 묻는 질문

**Q. 서버 주소를 한 번 받으면 계속 쓸 수 있나요?**
A. 서버는 점검이나 교체로 바뀔 수 있어, 연결이 안 되면 추천 서버를 다시 받는 편이 빠릅니다.

**Q. 회사 VPN 서버 주소는 어디서 찾나요?**
A. 회사 IT 담당자에게 받아야 합니다. 업체 계정 페이지에는 없습니다.

**Q. 와이어가드 설정 파일에도 서버 주소가 있나요?**
A. 파일 안의 Endpoint 항목이 서버 주소입니다. 사용법은 [와이어가드 사용방법](/info/wireguard-app-setup-guide/)에 있습니다.

## 결론

VPN 서버 주소는 업체 계정 페이지의 수동 설정 메뉴에서 받고, 로그인은 평소 비밀번호가 아닌 서비스 자격 증명으로 합니다. 연결 전에 두 정보를 같은 화면에서 함께 복사해 두세요.
