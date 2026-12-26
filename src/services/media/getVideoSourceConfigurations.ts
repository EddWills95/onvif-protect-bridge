import { envelope } from "../../utils/envelope";
import { Camera } from "../../domain/Camera";

export function getVideoSourceConfigurations(cameras: Camera[]): string {
  const configs = cameras
    .map(
      (camera) => `
  <trt:Configurations token="vsc_${camera.id}">
    <tt:Name>VideoSource</tt:Name>
    <tt:UseCount>1</tt:UseCount>
    <tt:SourceToken>vs_${camera.id}</tt:SourceToken>
    <tt:Bounds x="0" y="0" width="704" height="576"/>
  </trt:Configurations>`
    )
    .join("\n");

  return envelope(`
<trt:GetVideoSourceConfigurationsResponse
    xmlns:trt="http://www.onvif.org/ver10/media/wsdl"
    xmlns:tt="http://www.onvif.org/ver10/schema">
${configs}
</trt:GetVideoSourceConfigurationsResponse>`);
}
