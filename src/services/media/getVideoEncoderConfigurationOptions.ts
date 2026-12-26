import { envelope } from "../../utils/envelope";
import { Camera } from "../../domain/Camera";

/**
 * Advertises the one encoder setup the bridge can actually serve: the same
 * 704x576 H.264 that GetProfiles reports. UniFi Protect asks for this while
 * adopting a camera onto an AI Port and treats a failure as "Invalid credentials".
 */
export function getVideoEncoderConfigurationOptions(_camera?: Camera): string {
  return envelope(`
<trt:GetVideoEncoderConfigurationOptionsResponse
    xmlns:trt="http://www.onvif.org/ver10/media/wsdl"
    xmlns:tt="http://www.onvif.org/ver10/schema">
  <trt:Options>
    <tt:QualityRange>
      <tt:Min>1</tt:Min>
      <tt:Max>1</tt:Max>
    </tt:QualityRange>
    <tt:H264>
      <tt:ResolutionsAvailable>
        <tt:Width>704</tt:Width>
        <tt:Height>576</tt:Height>
      </tt:ResolutionsAvailable>
      <tt:GovLengthRange>
        <tt:Min>50</tt:Min>
        <tt:Max>50</tt:Max>
      </tt:GovLengthRange>
      <tt:FrameRateRange>
        <tt:Min>1</tt:Min>
        <tt:Max>25</tt:Max>
      </tt:FrameRateRange>
      <tt:EncodingIntervalRange>
        <tt:Min>1</tt:Min>
        <tt:Max>1</tt:Max>
      </tt:EncodingIntervalRange>
      <tt:H264ProfilesSupported>Baseline</tt:H264ProfilesSupported>
    </tt:H264>
  </trt:Options>
</trt:GetVideoEncoderConfigurationOptionsResponse>`);
}
