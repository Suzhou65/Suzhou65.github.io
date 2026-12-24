# Configuration Profiles Lib
[![File Count](https://img.shields.io/github/directory-file-count/Suzhou65/Suzhou65.github.io/lib_config)](https://shields.io/category/size)

## Cloudflare DNS-Over-HTTPS
### Configuration file description
> Use Cloudflare DNS over HTTPS on cellular networks, with backup Cloudflare IPv4/IPv6 DNS configuration.<br>
> When connecting to Wi-Fi or Ethernet, use network default DNS configuration.<br>
### Configuration profiles download
- Apple developer signed profile [download](https://github.takahashi65.info/lib_config/cellular.cloudflaredoh.mobileconfig).<br>
### Key payload
```xml
<key>PayloadContent</key>
<array>
	<dict>
		<key>DNSSettings</key>
		<dict>
			<key>DNSProtocol</key>
			<string>HTTPS</string>
			<key>ServerAddresses</key>
			<array>
				<string>1.1.1.1</string>
				<string>1.0.0.1</string>
				<string>2606:4700:4700::1111</string>
				<string>2606:4700:4700::1001</string>
			</array>
			<key>ServerURL</key>
			<string>https://cloudflare-dns.com/dns-query</string>
		</dict>
		<key>OnDemandRules</key>
		<array>
			<dict>
				<key>Action</key>
				<string>Connect</string>
				<key>InterfaceTypeMatch</key>
				<string>Cellular</string>
			</dict>
			<dict>
				<key>Action</key>
				<string>Disconnect</string>
				<key>InterfaceTypeMatch</key>
				<string>WiFi</string>
			</dict>
			<dict>
				<key>Action</key>
				<string>Disconnect</string>
				<key>InterfaceTypeMatch</key>
				<string>Ethernet</string>
			</dict>
		</array>
		<key>PayloadDescription</key>
		<string>Cloudflare DoH; Enabled when using cellular networks.</string>
		<key>PayloadDisplayName</key>
		<string>Cloudflare DoH (Cellular)</string>
		<key>PayloadIdentifier</key>
		<string>com.apple.dnsSettings.managed.XXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXX</string>
		<key>PayloadType</key>
		<string>com.apple.dnsSettings.managed</string>
		<key>PayloadUUID</key>
		<string>XXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXX</string>
		<key>PayloadVersion</key>
		<integer>X</integer>
	</dict>
</array>
```
## AdGuard DNS-Over-HTTPS
### Configuration file description
> Use AdGuard DNS over HTTPS on cellular networks, with backup AdGuard IPv4/IPv6 DNS configuration.<br>
> When connecting to Wi-Fi or Ethernet, use network default DNS configuration.<br>
### Configuration profiles download
- Apple developer signed profile [download](https://github.takahashi65.info/lib_config/cellular.adguarddoh.mobileconfig).<br>
### Key payload
```xml
<key>PayloadContent</key>
<array>
    <dict>
		<key>DNSSettings</key>
		<dict>
			<key>DNSProtocol</key>
			<string>HTTPS</string>
			<key>ServerAddresses</key>
			<array>
				<string>94.140.14.14</string>
				<string>94.140.15.15</string>
				<string>2a10:50c0::ad1:ff</string>
				<string>2a10:50c0::ad2:ff</string>
			</array>
			<key>ServerURL</key>
			<string>https://dns.adguard-dns.com/dns-query</string>
		</dict>
		<key>OnDemandRules</key>
		<array>
			<dict>
				<key>Action</key>
				<string>Connect</string>
				<key>InterfaceTypeMatch</key>
				<string>Cellular</string>
			</dict>
			<dict>
				<key>Action</key>
				<string>Disconnect</string>
				<key>InterfaceTypeMatch</key>
				<string>WiFi</string>
			</dict>
			<dict>
				<key>Action</key>
				<string>Disconnect</string>
				<key>InterfaceTypeMatch</key>
				<string>Ethernet</string>
			</dict>
		</array>
		<key>PayloadDescription</key>
		<string>AdGuard DoH; Enabled when using cellular and specify wireless networks.</string>
		<key>PayloadDisplayName</key>
		<string>AdGuard DoH</string>
		<key>PayloadIdentifier</key>
		<string>com.apple.dnsSettings.managed.XXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXX</string>
		<key>PayloadType</key>
		<string>com.apple.dnsSettings.managed</string>
		<key>PayloadUUID</key>
		<string>XXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXX</string>
		<key>PayloadVersion</key>
		<integer>X</integer>
	</dict>
</array>
```
