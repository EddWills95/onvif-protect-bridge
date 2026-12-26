import { envelope } from "../../utils/envelope";
import { Camera } from "../../domain/Camera";

export function getVideoEncoderConfigurations(cameras: Camera[]): string {
  const configs = cameras
    .map(
      (camera) => `
  <trt:Configurations token="vec_${camera.id}">
    <tt:Name>H264</tt:Name>
    <tt:UseCount>1</tt:UseCount>
    <tt:Encoding>H264</tt:Encoding>
    <tt:Resolution>
      <tt:Width>704</tt:Width>
      <tt:Height>576</tt:Height>
    </tt:Resolution>
    <tt:Quality>1</tt:Quality>
    <tt:RateControl>
      <tt:FrameRateLimit>25</tt:FrameRateLimit>
      <tt:EncodingInterval>1</tt:EncodingInterval>
      <tt:BitrateLimit>2048</tt:BitrateLimit>
    </tt:RateControl>
    <tt:H264>
      <tt:GovLength>50</tt:GovLength>
      <tt:H264Profile>Baseline</tt:H264Profile>
    </tt:H264>
  </trt:Configurations>`
    )
    .join("\n");

  return envelope(`
<trt:GetVideoEncoderConfigurationsResponse
    xmlns:trt="http://www.onvif.org/ver10/media/wsdl"
    xmlns:tt="http://www.onvif.org/ver10/schema">
${configs}
</trt:GetVideoEncoderConfigurationsResponse>`);
}
