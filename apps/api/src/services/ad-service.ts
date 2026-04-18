export const getVastTag = (placement: "preroll" | "midroll") => `<?xml version="1.0" encoding="UTF-8"?>
<VAST version="3.0">
  <Ad id="itube-${placement}">
    <InLine>
      <AdSystem>iTube Ads</AdSystem>
      <AdTitle>${placement} sample ad</AdTitle>
      <Impression><![CDATA[https://ads.itube.local/track/impression/${placement}]]></Impression>
      <Creatives>
        <Creative>
          <Linear>
            <Duration>00:00:15</Duration>
            <MediaFiles>
              <MediaFile delivery="progressive" type="video/mp4" width="1280" height="720">
                <![CDATA[https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4]]>
              </MediaFile>
            </MediaFiles>
            <VideoClicks>
              <ClickThrough><![CDATA[https://itube.local/ads/${placement}]]></ClickThrough>
            </VideoClicks>
          </Linear>
        </Creative>
      </Creatives>
    </InLine>
  </Ad>
</VAST>`;
