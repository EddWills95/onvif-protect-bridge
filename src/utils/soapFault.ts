import { envelope } from "./envelope";

/**
 * ONVIF "ActionNotSupported" fault. Clients such as UniFi Protect handle a
 * proper SOAP fault far better than a bare text/plain 500, which they can
 * misreport as an authentication failure.
 */
export function actionNotSupportedFault(service: string, action: string): string {
  const safeAction = action.replace(/[^\w.-]/g, "");
  return envelope(`
<s:Fault>
  <s:Code>
    <s:Value>s:Receiver</s:Value>
    <s:Subcode>
      <s:Value xmlns:ter="http://www.onvif.org/ver10/error">ter:ActionNotSupported</s:Value>
    </s:Subcode>
  </s:Code>
  <s:Reason>
    <s:Text xml:lang="en">${service} action not supported: ${safeAction}</s:Text>
  </s:Reason>
</s:Fault>`);
}
