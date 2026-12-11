---
title: "VPN 암호화 방식, AES-256과 ChaCha20은 뭐가 다를까?"
description: "주요 VPN은 AES-256-GCM과 ChaCha20-Poly1305 두 가지 암호를 씁니다. 와이어가드·노드링스·라이트웨이가 어떤 암호를 쓰는지, 둘 중 무엇이 더 안전한지 공식 문서 기준으로 정리했습니다."
date: 2027-01-13
thumbnail: /info/thumbnails/vpn-encryption-aes-chacha20-guide.png
tags: ["security-basics"]
cta: "암호화 방식을 공개하는 VPN, 가격부터 비교해 보세요"
---

요즘 주요 VPN이 쓰는 데이터 암호는 AES-256-GCM과 ChaCha20-Poly1305 두 가지로 좁혀집니다. 둘 다 현재 안전한 암호로 쓰이며, 차이는 보안 수준보다 기기에서 얼마나 빨리 돌아가느냐에 가깝습니다.

AES는 대부분의 PC·스마트폰 칩에 하드웨어 가속이 있어 빠르고, ChaCha20은 그런 가속이 없는 저사양 기기에서 유리합니다.

> **3줄 요약**
> - 와이어가드(노드링스 포함)는 ChaCha20-Poly1305로 고정돼 있습니다.
> - OpenVPN은 설정에 따라 고르며, NordVPN은 AES-256-GCM을 씁니다.
> - ExpressVPN 라이트웨이는 대부분 AES-256-GCM, 저사양 기기에서는 ChaCha20을 씁니다.

## VPN 암호화는 무엇을 보호하나요?

VPN은 내 기기와 VPN 서버 사이에 암호화 터널을 만듭니다. 이 구간을 지나는 데이터는 같은 와이파이를 쓰는 사람이나 통신사가 내용을 읽을 수 없습니다. 서버를 나간 뒤 목적지 사이트까지는 VPN 암호화가 아니라 사이트의 HTTPS가 보호합니다.

그래서 암호 이름보다 중요한 것은 "어디서 어디까지" 보호되는지 이해하는 것입니다. VPN이 막지 못하는 범위는 [VPN 해킹 방지 오해 글](/info/vpn-hacking-protection-myth/)에 정리돼 있습니다.

## 프로토콜마다 어떤 암호를 쓰나요?

2026년 12월 11일 각 공식 문서 기준입니다.

| 프로토콜 | 데이터 암호 | 근거 |
|---|---|---|
| 와이어가드 | ChaCha20-Poly1305 고정 | wireguard.com 프로토콜 문서 |
| 노드링스(NordVPN) | ChaCha20 | NordVPN 노드링스 소개 |
| OpenVPN(NordVPN) | AES-256-GCM, 4096비트 DH 키 | NordVPN 고객센터 |
| 라이트웨이(ExpressVPN) | AES-256-GCM 기본, 일부 ChaCha20 | ExpressVPN 암호화 안내 |

출처: [WireGuard 프로토콜](https://www.wireguard.com/protocol), [NordVPN 프로토콜 안내](https://support.nordvpn.com/hc/en-us/articles/19482810153745-Which-NordVPN-protocol-should-I-choose), [ExpressVPN 암호화](http://www.expressvpn.com/what-is-vpn/vpn-encryption)

와이어가드는 데이터 암호 외에 키 교환에 Curve25519, 해시에 BLAKE2s를 쓴다고 공식 문서에 적혀 있습니다. 암호 조합을 협상하지 않고 하나로 고정한 것이 특징입니다.

## AES-256과 ChaCha20 중 무엇이 더 안전한가요?

일반 사용자 입장에서는 우열을 따질 필요가 거의 없습니다. 두 암호 모두 현재 표준 프로토콜에서 쓰이고, 실제 차이는 속도입니다.

ExpressVPN은 대부분의 기기에 AES 하드웨어 가속이 있어 라이트웨이가 주로 AES를 쓰고, 저사양 라우터나 보급형 모바일 기기에서만 ChaCha20을 쓴다고 설명합니다. 사용자가 고를 일은 드물고 앱이 기기에 맞춰 정합니다.

## "군사 등급 암호화" 광고는 믿어도 되나요?

AES-256 자체는 널리 검증된 암호입니다. 다만 같은 AES를 써도 키 관리, 서버 운영, 앱의 유출 방지 기능에 따라 실제 안전성이 달라집니다. 광고 문구보다 프로토콜 이름과 독립 감사 여부를 확인하는 편이 낫습니다. 프로토콜 고르는 기준은 [VPN 프로토콜 비교 글](/info/vpn-protocol-comparison-guide/)과 [와이어가드 설명 글](/info/wireguard-vpn-protocol-guide/)을 참고하세요.

## 양자 컴퓨터가 나오면 지금 암호는 끝인가요?

업계는 키 교환 단계부터 대비하고 있습니다. NordVPN은 노드링스에 양자 내성 암호화를 2024년 리눅스 앱부터 넣고 다른 앱으로 넓혔다고 밝혔고, ExpressVPN은 라이트웨이에 ML-KEM을 쓴다고 안내합니다. 자세한 내용은 [양자 내성 VPN 글](/info/post-quantum-vpn-encryption-guide/)에서 다룹니다.

## 자주 묻는 질문

**Q. 앱에서 암호를 직접 바꿔야 하나요?**
A. 대부분 그럴 필요가 없습니다. 프로토콜을 고르면 암호가 따라 정해집니다.

**Q. AES-128은 위험한가요?**
A. OpenVPN 기본 목록에도 AES-128-GCM이 들어 있습니다. 서비스가 어떤 값을 쓰는지는 공식 문서로 확인하세요.

**Q. 암호화가 강하면 속도가 느려지나요?**
A. 하드웨어 가속이 있는 기기에서는 체감 차이가 크지 않습니다. 속도 문제는 서버 거리와 프로토콜 영향이 더 큽니다.

## 결론

AES-256-GCM과 ChaCha20-Poly1305는 둘 다 현재 쓰이는 안전한 암호이고, 기기 성능에 따라 앱이 맞는 쪽을 고릅니다. 암호 이름보다 프로토콜과 유출 방지 기능, 기록 정책을 함께 보세요. 노드링스를 기본으로 쓰는 서비스를 보려면 [NordVPN 현재 가격 보기](https://lpweb.kr/click.php?m=nordvpn2&a=A100710018&l=0000&u_id=vpninfobodyvpnencryptionaeschacha20guide)를 확인하세요.
