import { useMediaDeviceSelect } from "@livekit/components-react";
import { useEffect } from "react";
import { Label } from "~/components/ui/label";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";

type Props = {
      kind: MediaDeviceKind;
      inputId: string | null;
      setInput: (id: string) => void;
};

export function DeviceSelector({ kind, inputId, setInput }: Props) {
      const { devices, activeDeviceId, setActiveMediaDevice } = useMediaDeviceSelect({
            kind,
            requestPermissions: false,
      });

      useEffect(() => {
            if (!inputId) return;
            if (!devices.length) return;

            const exists = devices.some((d) => d.deviceId === inputId);

            if (!exists) return;

            setActiveMediaDevice(inputId);
      }, [devices, inputId]);

      const validDevices = devices.filter((d) => d.deviceId && d.deviceId !== "default");

      if (!validDevices.length) {
            return <p className="text-xs">No devices detected</p>;
      }

      return (
            <RadioGroup defaultValue={activeDeviceId} value={activeDeviceId} onValueChange={setActiveMediaDevice} className="gap-0">
                  {validDevices.map((device) => (
                        <Label
                              onClick={() => {
                                    setActiveMediaDevice(device.deviceId);
                                    setInput(device.deviceId);
                              }}
                              className="flex items-center space-x-2  hover:bg-secondary p-2"
                              key={device.deviceId}
                              htmlFor={device.deviceId}
                        >
                              <RadioGroupItem value={device.deviceId} id={device.deviceId} />
                              <span className="text-xs">{device.label}</span>
                        </Label>
                  ))}
            </RadioGroup>
      );
}
