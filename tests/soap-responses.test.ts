import { describe, expect, it } from "vitest";
import { Camera } from "../src/domain/Camera";
import { getVideoEncoderConfigurationOptions } from "../src/services/media/getVideoEncoderConfigurationOptions";
import { getVideoEncoderConfigurations } from "../src/services/media/getVideoEncoderConfigurations";
import { getVideoSourceConfigurations } from "../src/services/media/getVideoSourceConfigurations";
import { actionNotSupportedFault } from "../src/utils/soapFault";

const camera = new Camera({
  id: "cam1",
  name: "Test",
  port: 8080,
  rtspUrl: "rtsp://example/stream",
});

describe("media responses used while adopting onto an AI Port", () => {
  it("encoder options match the profile resolution", () => {
    const xml = getVideoEncoderConfigurationOptions(camera);
    expect(xml).toContain("GetVideoEncoderConfigurationOptionsResponse");
    expect(xml).toContain("<tt:Width>704</tt:Width>");
    expect(xml).toContain("<tt:Height>576</tt:Height>");
  });

  it("encoder and source configurations use the same tokens as GetProfiles", () => {
    expect(getVideoEncoderConfigurations([camera])).toContain('token="vec_cam1"');
    expect(getVideoSourceConfigurations([camera])).toContain('token="vsc_cam1"');
  });

  it("unsupported actions produce an ONVIF fault and strip unsafe characters", () => {
    const xml = actionNotSupportedFault("Media", "Foo<script>");
    expect(xml).toContain("ter:ActionNotSupported");
    expect(xml).not.toContain("<script>");
  });
});
