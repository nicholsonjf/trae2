import React, { useEffect } from 'react';
import { Mic, MicOff, Wifi, WifiOff } from 'lucide-react';
import { AssistantPanelProps } from '../types';
import { useUiState } from '../contexts/UiStateContext';

export function AssistantPanel({ isRunning }: AssistantPanelProps) {
  const { connected } = useUiState();

  // Hook that activates when window.Vapi is detected
  useEffect(() => {
    if (window.Vapi) {
      console.log('Vapi SDK detected and ready for integration');
      
      // Example of how to listen to Vapi events
      // window.Vapi.on('call-start', () => {
      //   console.log('Call started');
      // });
      
      // window.Vapi.on('call-end', () => {
      //   console.log('Call ended');
      // });
      
      // window.Vapi.on('message', (message) => {
      //   console.log('Message received:', message);
      // });
    }
  }, []);

  return (
    <section 
      className="assistant-panel flex-1 p-6" 
      aria-label="Voice assistant"
    >
      <div className="mx-auto max-w-2xl">
        <div className="card relative overflow-hidden">
          {/* Connection Status Indicator */}
          <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center space-x-2 rounded-full bg-white/90 px-3 py-1 text-sm backdrop-blur-sm dark:bg-gray-900/90">
              {connected ? (
                <>
                  <Wifi className="h-4 w-4 text-green-500" />
                  <span className="text-green-700 dark:text-green-400">Online</span>
                </>
              ) : (
                <>
                  <WifiOff className="h-4 w-4 text-red-500" />
                  <span className="text-red-700 dark:text-red-400">Offline</span>
                </>
              )}
            </div>
          </div>

          {/* Session Status Indicator */}
          {isRunning && (
            <div className="absolute top-4 left-4 z-10">
              <div className="flex items-center space-x-2 rounded-full bg-primary-500/90 px-3 py-1 text-sm text-white backdrop-blur-sm">
                <div className="h-2 w-2 animate-pulse rounded-full bg-white" />
                <span>Active Session</span>
              </div>
            </div>
          )}

          {/* Vapi Embed Container */}
          <div className="aspect-video w-full rounded-lg bg-gray-50 dark:bg-gray-800">
            {/* ===== VAPI EMBED START =====
                Paste the Vapi voice assistant embed snippet below.
                For example, a <script> loader and a target <div>.
                Nothing here runs until the user pastes their code.
            */}
            
<vapi-widget assistant-id="d8bca5d2-9684-45fd-872b-a80199dc1504" public-key="93b5da30-c76d-47be-8a42-f735c704b838"></vapi-widget>

<script>
  var vapiInstance = null;
  const assistant = "<assistant_id>"; // Substitute with your assistant ID
  const apiKey = "<your_public_api_key>"; // Substitute with your Public key from Vapi Dashboard.
  const buttonConfig = {}; // Modify this as required
  (function (d, t) {
    var g = document.createElement(t),
      s = d.getElementsByTagName(t)[0];
    g.src =
      "https://cdn.jsdelivr.net/gh/VapiAI/html-script-tag@latest/dist/assets/index.js";
    g.defer = true;
    g.async = true;
    s.parentNode.insertBefore(g, s);
    g.onload = function () {
      vapiInstance = window.vapiSDK.run({
        apiKey: apiKey, // mandatory
        assistant: assistant, // mandatory
        config: buttonConfig, // optional
      });
    };
  })(document, "script");
</script>

            
            {/* ===== VAPI EMBED END ===== */}
            
            {/* Placeholder Content - Remove when Vapi code is added */}
            <div className="flex h-full items-center justify-center p-8">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900">
                  {isRunning ? (
                    <Mic className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  ) : (
                    <MicOff className="h-8 w-8 text-gray-400" />
                  )}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                  Voice Assistant Ready
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {connected 
                    ? 'Replace this placeholder with your Vapi embed code'
                    : 'You\'re offline — the assistant requires connectivity'
                  }
                </p>
                {!connected && (
                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-500">
                    Please check your internet connection
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Integration Instructions */}
          <div className="mt-4 rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
            <h4 className="mb-2 text-sm font-medium text-blue-900 dark:text-blue-100">
              Integration Instructions
            </h4>
            <ol className="space-y-1 text-xs text-blue-800 dark:text-blue-200">
              <li>1. Search for <code className="rounded bg-blue-100 px-1 dark:bg-blue-800">VAPI_EMBED_CODE_HERE</code> in the source code</li>
              <li>2. Replace the comment with your Vapi embed snippet</li>
              <li>3. Remove this instruction panel</li>
              <li>4. Test your voice assistant integration</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}