/**
 * GPTAssistant Documentation - Interactive JavaScript
 * Google Material Design Theme
 */

// Data: Methods and Events from the extension with detailed parameter descriptions
const methods = [
    {
        id: "Initialize",
        name: "Initialize",
        description: "Set your OpenAI API key. Call this before using any other function in the extension.",
        params: [
            { name: "apiKey", type: "text", desc: "Your OpenAI API key from platform.openai.com. Keep this secure and never expose it in your app's visible code." }
        ],
        image: "Initialize_Method.png"
    },
    {
        id: "CreateAssistant",
        name: "CreateAssistant",
        description: "Create a new Assistant with a name, instructions, model (dropdown), and tools. Optionally attach files for code interpreter or vector store for file search.",
        params: [
            { name: "name", type: "text", desc: "A friendly name for your assistant (e.g., 'Customer Support Bot', 'Math Tutor')." },
            { name: "instructions", type: "text", desc: "The system prompt that defines your assistant's personality and behavior. Be specific about how it should respond." },
            { name: "model", type: "ModelType", desc: "The AI model to use. GPT-4.1 is recommended for best performance. Use the helper dropdown to select." },
            { name: "tools", type: "list", desc: "List of tools to enable: 'code_interpreter' (run Python code), 'file_search' (search uploaded documents)." },
            { name: "codeInterpreterFileIds", type: "list", desc: "File IDs (from UploadFile) to attach for code interpreter. These files can be analyzed/processed by the AI." },
            { name: "fileSearchVectorStoreIds", type: "list", desc: "Vector store IDs (from CreateVectorStore) for file search. Must start with 'vs_'." }
        ],
        image: "CreateAssistant_Method.png"
    },
    {
        id: "ValidateApiKey",
        name: "ValidateApiKey",
        description: "Validates the current API key by attempting to list models. Useful to verify the key works before making other calls.",
        params: [],
        image: "ValidateApiKey_Method.png"
    },
    {
        id: "RetrieveAssistant",
        name: "RetrieveAssistant",
        description: "Retrieve an existing Assistant by its ID to get its details like name, instructions, and model.",
        params: [
            { name: "assistantId", type: "text", desc: "The unique ID of the assistant (starts with 'asst_'). Get this from AssistantCreated event or store it in TinyDB." }
        ],
        image: "RetrieveAssistant_Method.png"
    },
    {
        id: "ModifyAssistant",
        name: "ModifyAssistant",
        description: "Modify an existing Assistant's properties, tools, and resources. Only include parameters you want to change.",
        params: [
            { name: "assistantId", type: "text", desc: "The unique ID of the assistant to modify (starts with 'asst_')." },
            { name: "name", type: "text", desc: "New name for the assistant. Leave empty to keep current name." },
            { name: "description", type: "text", desc: "New description. Empty string clears it, leave empty to keep current." },
            { name: "instructions", type: "text", desc: "New system instructions. Empty string clears it, leave empty to keep current." },
            { name: "model", type: "text", desc: "New model ID (e.g., 'gpt-4.1'). Leave empty to keep current model." },
            { name: "tools", type: "list", desc: "New list of enabled tools. Empty list removes all tools." },
            { name: "codeInterpreterFileIds", type: "list", desc: "New file IDs for code interpreter. Empty list clears attached files." },
            { name: "fileSearchVectorStoreIds", type: "list", desc: "New vector store IDs for file search. Empty list clears vector stores." },
            { name: "metadata", type: "dictionary", desc: "Key-value pairs for custom metadata (max 16 pairs, 64 chars per key, 512 per value)." }
        ],
        image: "ModifyAssistant_Method.png"
    },
    {
        id: "CreateThread",
        name: "CreateThread",
        description: "Create a new conversation Thread. Each thread maintains its own conversation history. Use this to start a new chat session.",
        params: [],
        image: "CreateThread_Method.png"
    },
    {
        id: "CreateThreadWithAdvancedToolResources",
        name: "CreateThreadWithAdvancedToolResources",
        description: "Create a Thread with optional initial messages, tool resources, and metadata for advanced use cases.",
        params: [
            { name: "initialMessages", type: "list", desc: "List of message dictionaries to pre-populate the thread. Each dict needs 'role' and 'content' keys." },
            { name: "toolNamesForResources", type: "list", desc: "List of tool names ('code_interpreter' or 'file_search') that will use the provided resources." },
            { name: "filesOrVectorStoreIdsForTools", type: "list", desc: "List of lists - each inner list contains file IDs or vector store IDs for the corresponding tool." },
            { name: "metadata", type: "dictionary", desc: "Key-value pairs for custom thread metadata." }
        ],
        image: "CreateThreadWithAdvancedToolResources_Method.png"
    },
    {
        id: "RetrieveThread",
        name: "RetrieveThread",
        description: "Retrieve an existing Thread by its ID to get its details and metadata.",
        params: [
            { name: "threadId", type: "text", desc: "The unique ID of the thread (starts with 'thread_'). Get this from ThreadCreated event." }
        ],
        image: "RetrieveThread_Method.png"
    },
    {
        id: "AddMessageToThread",
        name: "AddMessageToThread",
        description: "Add a plain text message to a thread, with optional file attachments. Role must be 'user' for user messages.",
        params: [
            { name: "threadId", type: "text", desc: "The thread ID to add the message to (starts with 'thread_')." },
            { name: "role", type: "text", desc: "Must be 'user'. This is the role of the message sender." },
            { name: "content", type: "text", desc: "The text content of the message. This is what the user is asking or saying." },
            { name: "attachedFileIds", type: "list", desc: "Optional list of file IDs to attach to this specific message." },
            { name: "attachmentToolTypes", type: "list", desc: "Required if files are attached. List of tool types ('code_interpreter' or 'file_search') that can use the files." }
        ],
        image: "AddMessageToThread_Method.png"
    },
    {
        id: "AddMessageWithContentBlocks",
        name: "AddMessageWithContentBlocks",
        description: "Add a message with text, image URLs, or image files to a thread. Supports multimodal content for vision-enabled models.",
        params: [
            { name: "threadId", type: "text", desc: "The thread ID to add the message to." },
            { name: "role", type: "text", desc: "Must be 'user' for user messages." },
            { name: "contentBlocks", type: "list", desc: "List of content block dictionaries. Each block has 'type' ('text', 'image_url', 'image_file') and corresponding data." },
            { name: "attachments", type: "list", desc: "Optional attachments with file_id and tool_types for each." }
        ],
        image: "AddMessageWithContentBlocks_Method.png"
    },
    {
        id: "CreateRunAndPoll",
        name: "CreateRunAndPoll",
        description: "Create a run for a thread using an assistant, poll for completion, and fetch messages. Best for simple use cases where you just want the final response.",
        params: [
            { name: "threadId", type: "text", desc: "The thread ID containing the conversation (starts with 'thread_')." },
            { name: "assistantId", type: "text", desc: "The assistant ID to run (starts with 'asst_')." },
            { name: "instructionsOverride", type: "text", desc: "Optional instructions to override the assistant's default instructions for this run only." },
            { name: "pollingIntervalMillis", type: "number", desc: "How often to check run status (milliseconds). Default: 2000 (2 seconds). Use 0 for default." },
            { name: "maxPollingAttempts", type: "number", desc: "Maximum number of status checks before timeout. Default: 60 (2 minutes total). Use 0 for default." }
        ],
        image: "CreateRunAndPoll_Method.png"
    },
    {
        id: "CreateRunAndManage",
        name: "CreateRunAndManage",
        description: "Create a run with support for real-time streaming. Enable streaming for ChatGPT-like typing effects!",
        params: [
            { name: "threadId", type: "text", desc: "The thread ID containing the conversation." },
            { name: "assistantId", type: "text", desc: "The assistant ID to run." },
            { name: "instructionsOverride", type: "text", desc: "Optional instructions override for this run." },
            { name: "streamEnabled", type: "boolean", desc: "Set to TRUE for real-time streaming (typing effect). FALSE uses polling instead." },
            { name: "pollingIntervalMillis", type: "number", desc: "Polling interval if streaming is disabled. Use 0 for default." },
            { name: "maxPollingAttempts", type: "number", desc: "Max polling attempts if streaming is disabled. Use 0 for default." }
        ],
        image: "CreateRunAndManage_Method.png"
    },
    {
        id: "UploadFile",
        name: "UploadFile",
        description: "Upload a single file to OpenAI for use with assistants or vision. The file can then be attached to assistants or messages.",
        params: [
            { name: "absoluteFilePath", type: "text", desc: "Full absolute path to the file on device (e.g., '/storage/emulated/0/Download/document.pdf')." },
            { name: "purpose", type: "FilePurpose", desc: "Use 'Assistants' for code interpreter/file search, or 'Vision' for image analysis. Select from dropdown." }
        ],
        image: "UploadFile_Method.png"
    },
    {
        id: "UploadMultipleFiles",
        name: "UploadMultipleFiles",
        description: "Upload multiple files at once. Fires MultipleFilesUploadCompleted with results for all files.",
        params: [
            { name: "absoluteFilePaths", type: "list", desc: "List of full absolute paths to files to upload." },
            { name: "purpose", type: "FilePurpose", desc: "Purpose for all files being uploaded. Select from dropdown." }
        ],
        image: "UploadMultipleFiles_Method.png"
    },
    {
        id: "CreateVectorStore",
        name: "CreateVectorStore",
        description: "Create a new Vector Store for RAG (Retrieval-Augmented Generation). Upload files to enable AI to search and answer questions from your documents.",
        params: [
            { name: "name", type: "text", desc: "A friendly name for the vector store (e.g., 'Company FAQ', 'Product Manual')." },
            { name: "fileIds", type: "list", desc: "List of file IDs (from UploadFile) to add to this vector store initially." },
            { name: "expiresAfter", type: "dictionary", desc: "Optional expiration policy. Dictionary with 'anchor' ('last_active_at') and 'days' (1-365)." },
            { name: "metadata", type: "dictionary", desc: "Optional key-value pairs for custom metadata." }
        ],
        image: "CreateVectorStore_Method.png"
    },
    {
        id: "AddFilesToVectorStore",
        name: "AddFilesToVectorStore",
        description: "Add more files to an existing Vector Store as a batch. Polls for completion automatically.",
        params: [
            { name: "vectorStoreId", type: "text", desc: "The vector store ID to add files to (starts with 'vs_')." },
            { name: "fileIds", type: "list", desc: "List of file IDs to add to the vector store." },
            { name: "pollingIntervalMillis", type: "number", desc: "How often to check batch status. Use 0 for default (2000ms)." },
            { name: "maxPollingAttempts", type: "number", desc: "Max status checks before timeout. Use 0 for default (60)." }
        ],
        image: "AddFilesToVectorStore_Method.png"
    },
    {
        id: "RemoveFileFromVectorStore",
        name: "RemoveFileFromVectorStore",
        description: "Remove a file from a Vector Store. The file itself is not deleted, just removed from the vector store.",
        params: [
            { name: "vectorStoreId", type: "text", desc: "The vector store ID (starts with 'vs_')." },
            { name: "fileId", type: "text", desc: "The file ID to remove from the vector store (starts with 'file-')." }
        ],
        image: "RemoveFileFromVectorStore_Method.png"
    }
];

const events = [
    {
        id: "AssistantCreated",
        name: "AssistantCreated",
        description: "Triggered when an Assistant is successfully created. Store the assistantId for future use!",
        params: [
            { name: "assistantId", type: "text", desc: "Unique ID of the created assistant (starts with 'asst_'). Store this in TinyDB!" },
            { name: "name", type: "text", desc: "The name you gave to the assistant." },
            { name: "model", type: "text", desc: "The model the assistant uses (e.g., 'gpt-4.1')." },
            { name: "instructions", type: "text", desc: "The system instructions you provided." },
            { name: "rawResponse", type: "text", desc: "Full JSON response from API. Parse with JSON tools for additional details." }
        ],
        image: "AssistantCreated_Event.png"
    },
    {
        id: "AssistantRetrieved",
        name: "AssistantRetrieved",
        description: "Triggered when an existing Assistant's details are successfully retrieved.",
        params: [
            { name: "assistantId", type: "text", desc: "The ID of the retrieved assistant." },
            { name: "name", type: "text", desc: "The assistant's name." },
            { name: "description", type: "text", desc: "The assistant's description (may be empty)." },
            { name: "model", type: "text", desc: "The model being used." },
            { name: "instructions", type: "text", desc: "The system instructions." },
            { name: "rawResponse", type: "text", desc: "Full JSON response with all assistant details including tools and metadata." }
        ],
        image: "AssistantRetrieved_Event.png"
    },
    {
        id: "AssistantModified",
        name: "AssistantModified",
        description: "Triggered when an Assistant is successfully modified.",
        params: [
            { name: "assistantId", type: "text", desc: "The ID of the modified assistant." },
            { name: "rawResponse", type: "text", desc: "Full JSON response with the updated assistant object." }
        ],
        image: "AssistantModified_Event.png"
    },
    {
        id: "ThreadCreated",
        name: "ThreadCreated",
        description: "Triggered when a new Thread is successfully created. Store the threadId for the conversation!",
        params: [
            { name: "threadId", type: "text", desc: "Unique ID of the created thread (starts with 'thread_'). Store this to continue the conversation!" },
            { name: "createdAtTimestamp", type: "number", desc: "Unix timestamp when the thread was created." },
            { name: "rawResponse", type: "text", desc: "Full JSON response from API." }
        ],
        image: "ThreadCreated_Event.png"
    },
    {
        id: "ThreadRetrieved",
        name: "ThreadRetrieved",
        description: "Triggered when an existing Thread's details are successfully retrieved.",
        params: [
            { name: "threadId", type: "text", desc: "The ID of the retrieved thread." },
            { name: "createdAtTimestamp", type: "number", desc: "Unix timestamp when the thread was created." },
            { name: "metadataJson", type: "text", desc: "JSON string of the thread's metadata." },
            { name: "rawResponse", type: "text", desc: "Full JSON response." }
        ],
        image: "ThreadRetrieved_Event.png"
    },
    {
        id: "MessageAdded",
        name: "MessageAdded",
        description: "Triggered when a message is successfully added to a thread.",
        params: [
            { name: "messageId", type: "text", desc: "Unique ID of the added message (starts with 'msg_')." },
            { name: "threadId", type: "text", desc: "The thread the message was added to." },
            { name: "role", type: "text", desc: "The role of the message sender ('user' or 'assistant')." },
            { name: "content", type: "text", desc: "The text content of the message." },
            { name: "createdAtTimestamp", type: "number", desc: "Unix timestamp when the message was created." },
            { name: "rawResponse", type: "text", desc: "Full JSON response with message details." }
        ],
        image: "MessageAdded_Event.png"
    },
    {
        id: "RunInitiated",
        name: "RunInitiated",
        description: "Fired when a Run is successfully initiated by the API (polling mode). The run is now processing.",
        params: [
            { name: "runId", type: "text", desc: "Unique ID of the run (starts with 'run_')." },
            { name: "threadId", type: "text", desc: "The thread being processed." },
            { name: "assistantId", type: "text", desc: "The assistant processing the run." },
            { name: "initialStatus", type: "text", desc: "Initial status (usually 'queued' or 'in_progress')." },
            { name: "createdAtTimestamp", type: "number", desc: "Unix timestamp when the run started." },
            { name: "rawResponse", type: "text", desc: "Full JSON run object." }
        ],
        image: "RunInitiated_Event.png"
    },
    {
        id: "RunPollingStatus",
        name: "RunPollingStatus",
        description: "Fired periodically with the current status of an ongoing Run during polling. Use to show loading progress.",
        params: [
            { name: "runId", type: "text", desc: "The run being polled." },
            { name: "status", type: "text", desc: "Current status: 'queued', 'in_progress', 'requires_action', 'completed', 'failed', etc." },
            { name: "rawRunObjectResponse", type: "text", desc: "Full JSON run object with current state." }
        ],
        image: "RunPollingStatus_Event.png"
    },
    {
        id: "RunRequiresAction",
        name: "RunRequiresAction",
        description: "Fired when a Run requires action (e.g., function call outputs). Handle tool outputs here for function calling.",
        params: [
            { name: "runId", type: "text", desc: "The run requiring action." },
            { name: "threadId", type: "text", desc: "The thread of the run." },
            { name: "requiredActionJson", type: "text", desc: "JSON with required action details, including function names and arguments." },
            { name: "rawRunObjectResponse", type: "text", desc: "Full run object JSON." }
        ],
        image: "RunRequiresAction_Event.png"
    },
    {
        id: "RunFailed",
        name: "RunFailed",
        description: "Fired if a Run fails, is cancelled, expires, or polling times out. Check the status and error for details.",
        params: [
            { name: "runId", type: "text", desc: "The failed run ID." },
            { name: "threadId", type: "text", desc: "The thread the run was on." },
            { name: "status", type: "text", desc: "Final status: 'failed', 'cancelled', 'expired', or 'polling_timed_out'." },
            { name: "lastErrorJsonOrMessage", type: "text", desc: "Error details - JSON for API errors or message for timeout." },
            { name: "rawRunObjectResponse", type: "text", desc: "Full run object JSON." }
        ],
        image: "RunFailed_Event.png"
    },
    {
        id: "RunCompletedAndMessagesFetched",
        name: "RunCompletedAndMessagesFetched",
        description: "Fired when a Run completes successfully and new assistant messages have been fetched. This is your main response handler in polling mode!",
        params: [
            { name: "runId", type: "text", desc: "The completed run ID." },
            { name: "threadId", type: "text", desc: "The thread the run was on." },
            { name: "assistantMessageTexts", type: "list", desc: "List of all new assistant message texts (usually just one)." },
            { name: "assistantMessageIds", type: "list", desc: "List of corresponding message IDs." },
            { name: "assistantMessageRoles", type: "list", desc: "List of roles (will be 'assistant')." },
            { name: "lastAssistantMessageText", type: "text", desc: "The most recent assistant response - use this for simple chat displays!" },
            { name: "lastAssistantMessageId", type: "text", desc: "ID of the last message." },
            { name: "lastAssistantMessageRole", type: "text", desc: "Role of last message ('assistant')." },
            { name: "allMessagesRawResponse", type: "text", desc: "Full JSON response of fetched messages." },
            { name: "rawRunObjectResponse", type: "text", desc: "Full run object JSON." }
        ],
        image: "RunCompletedAndMessagesFetched_Event.png"
    },
    {
        id: "StreamTextCreated",
        name: "StreamTextCreated",
        description: "Stream Event: A new assistant text message has started generating. Initialize your text display here.",
        params: [
            { name: "messageId", type: "text", desc: "ID of the message being generated." },
            { name: "role", type: "text", desc: "Role of the message (will be 'assistant')." }
        ],
        image: "StreamTextCreated_Event.png"
    },
    {
        id: "StreamTextDelta",
        name: "StreamTextDelta",
        description: "Stream Event: A chunk of text has been received. Append this to your display for a typing effect! 🎬",
        params: [
            { name: "messageId", type: "text", desc: "ID of the message this chunk belongs to." },
            { name: "textChunk", type: "text", desc: "The text chunk to append. Concatenate all chunks for the full response." }
        ],
        image: "StreamTextDelta_Event.png"
    },
    {
        id: "StreamTextMessageCompleted",
        name: "StreamTextMessageCompleted",
        description: "Stream Event: An assistant message is fully complete. Contains the full accumulated text.",
        params: [
            { name: "messageId", type: "text", desc: "ID of the completed message." },
            { name: "fullText", type: "text", desc: "The complete message text (all chunks combined)." },
            { name: "role", type: "text", desc: "Role ('assistant')." },
            { name: "rawMessageObjectJson", type: "text", desc: "Full message object JSON." }
        ],
        image: "StreamTextMessageCompleted_Event.png"
    },
    {
        id: "StreamToolCallCreated",
        name: "StreamToolCallCreated",
        description: "Stream Event: A tool call (code_interpreter or function) has been created by the assistant.",
        params: [
            { name: "toolCallId", type: "text", desc: "Unique ID of this tool call." },
            { name: "stepId", type: "text", desc: "The run step ID containing this tool call." },
            { name: "toolType", type: "text", desc: "Type of tool: 'code_interpreter', 'file_search', or 'function'." },
            { name: "toolName", type: "text", desc: "Name of the tool or function being called." },
            { name: "rawToolCallJson", type: "text", desc: "Full tool call object JSON." }
        ],
        image: "StreamToolCallCreated_Event.png"
    },
    {
        id: "StreamToolCallInputDelta",
        name: "StreamToolCallInputDelta",
        description: "Stream Event: A chunk of input (usually Python code) is being streamed for code interpreter.",
        params: [
            { name: "toolCallId", type: "text", desc: "The tool call this input belongs to." },
            { name: "stepId", type: "text", desc: "The run step ID." },
            { name: "inputChunk", type: "text", desc: "The code/input chunk being streamed. Concatenate for full input." }
        ],
        image: "StreamToolCallInputDelta_Event.png"
    },
    {
        id: "StreamToolCallOutputDelta",
        name: "StreamToolCallOutputDelta",
        description: "Stream Event: A chunk of output (logs, results) from a tool call is being streamed.",
        params: [
            { name: "toolCallId", type: "text", desc: "The tool call this output belongs to." },
            { name: "stepId", type: "text", desc: "The run step ID." },
            { name: "outputChunk", type: "text", desc: "The output/log chunk being streamed." },
            { name: "outputType", type: "text", desc: "Type of output: 'logs', 'image', etc." }
        ],
        image: "StreamToolCallOutputDelta_Event.png"
    },
    {
        id: "StreamToolCallCompleted",
        name: "StreamToolCallCompleted",
        description: "Stream Event: A tool call has completed with its full output.",
        params: [
            { name: "toolCallId", type: "text", desc: "The completed tool call ID." },
            { name: "stepId", type: "text", desc: "The run step ID." },
            { name: "toolType", type: "text", desc: "Type of tool that completed." },
            { name: "outputJson", type: "text", desc: "JSON containing the tool's full output/result." },
            { name: "rawToolCallJson", type: "text", desc: "Full tool call object JSON with all details." }
        ],
        image: "StreamToolCallCompleted_Event.png"
    },
    {
        id: "StreamRunRequiresAction",
        name: "StreamRunRequiresAction",
        description: "Stream Event: Run requires action (function call). Submit tool outputs to continue.",
        params: [
            { name: "runId", type: "text", desc: "The run requiring action." },
            { name: "threadId", type: "text", desc: "The thread of the run." },
            { name: "requiredActionJson", type: "text", desc: "JSON with function call details to process." },
            { name: "rawRunObjectJson", type: "text", desc: "Full run object JSON." }
        ],
        image: "StreamRunRequiresAction_Event.png"
    },
    {
        id: "StreamRunCompleted",
        name: "StreamRunCompleted",
        description: "Stream Event: Run has completed successfully. All streaming is done! ✅",
        params: [
            { name: "runId", type: "text", desc: "The completed run ID." },
            { name: "threadId", type: "text", desc: "The thread the run was on." },
            { name: "rawRunObjectJson", type: "text", desc: "Full run object JSON with final state." }
        ],
        image: "StreamRunCompleted_Event.png"
    },
    {
        id: "StreamRunFailed",
        name: "StreamRunFailed",
        description: "Stream Event: Run has failed, been cancelled, expired, or is incomplete. Handle errors here.",
        params: [
            { name: "runId", type: "text", desc: "The failed run ID." },
            { name: "threadId", type: "text", desc: "The thread of the run." },
            { name: "status", type: "text", desc: "Final status: 'failed', 'cancelled', 'expired', or 'incomplete'." },
            { name: "lastErrorOrDetailsJson", type: "text", desc: "JSON with error details or incomplete_details." },
            { name: "rawRunObjectJson", type: "text", desc: "Full run object JSON." }
        ],
        image: "StreamRunFailed_Event.png"
    },
    {
        id: "StreamError",
        name: "StreamError",
        description: "Fired when a stream connection error occurs. Check network connectivity.",
        params: [
            { name: "errorMessage", type: "text", desc: "Description of the stream error (e.g., 'Connection timeout', 'Socket closed')." },
            { name: "blockNameHint", type: "text", desc: "Context hint: 'StreamSetup', 'StreamReading', or 'StreamRequestBuild'." }
        ],
        image: "StreamError_Event.png"
    },
    {
        id: "FileUploaded",
        name: "FileUploaded",
        description: "Triggered when a file is successfully uploaded. Save the fileId to use with assistants or vector stores!",
        params: [
            { name: "fileId", type: "text", desc: "Unique ID of the uploaded file (starts with 'file-'). Store this!" },
            { name: "fileName", type: "text", desc: "Original name of the uploaded file." },
            { name: "purpose", type: "text", desc: "The purpose used: 'assistants' or 'vision'." },
            { name: "fileSize", type: "number", desc: "Size of the file in bytes." },
            { name: "originalPath", type: "text", desc: "The original file path that was uploaded from." },
            { name: "rawResponse", type: "text", desc: "Full JSON response." }
        ],
        image: "FileUploaded_Event.png"
    },
    {
        id: "FileUploadFailed",
        name: "FileUploadFailed",
        description: "Triggered when a file upload fails. Check the error message for details.",
        params: [
            { name: "originalPath", type: "text", desc: "The file path that failed to upload." },
            { name: "purpose", type: "text", desc: "The purpose that was attempted." },
            { name: "errorMessage", type: "text", desc: "Description of why the upload failed." },
            { name: "responseCode", type: "number", desc: "HTTP response code (0 if network error)." },
            { name: "rawResponse", type: "text", desc: "Raw API response or error details." }
        ],
        image: "FileUploadFailed_Event.png"
    },
    {
        id: "MultipleFilesUploadCompleted",
        name: "MultipleFilesUploadCompleted",
        description: "Fired after attempting to upload multiple files. Contains both successes and failures.",
        params: [
            { name: "uploadedFileDetails", type: "list", desc: "List of successfully uploaded file info (dictionaries with id, name, size, etc.)." },
            { name: "failedFileDetails", type: "list", desc: "List of failed uploads (dictionaries with path, error, etc.)." }
        ],
        image: "MultipleFilesUploadCompleted_Event.png"
    },
    {
        id: "VectorStoreCreated",
        name: "VectorStoreCreated",
        description: "Triggered when a new Vector Store is successfully created. Save the ID for file search!",
        params: [
            { name: "vectorStoreId", type: "text", desc: "Unique ID of the vector store (starts with 'vs_'). Store this!" },
            { name: "name", type: "text", desc: "The name you gave to the vector store." },
            { name: "status", type: "text", desc: "Current status: 'completed', 'in_progress', 'expired'." },
            { name: "createdAtTimestamp", type: "number", desc: "Unix timestamp when created." },
            { name: "rawResponse", type: "text", desc: "Full JSON response." }
        ],
        image: "VectorStoreCreated_Event.png"
    },
    {
        id: "VectorStoreFileBatchCreated",
        name: "VectorStoreFileBatchCreated",
        description: "Fired when a file batch creation is initiated for a Vector Store. Files are being processed.",
        params: [
            { name: "vectorStoreId", type: "text", desc: "The vector store receiving the files." },
            { name: "batchId", type: "text", desc: "Unique ID of this file batch operation." },
            { name: "status", type: "text", desc: "Initial status (usually 'in_progress')." },
            { name: "rawResponse", type: "text", desc: "Full JSON response." }
        ],
        image: "VectorStoreFileBatchCreated_Event.png"
    },
    {
        id: "VectorStoreFileBatchStatus",
        name: "VectorStoreFileBatchStatus",
        description: "Fired periodically with the status of a Vector Store file batch being processed.",
        params: [
            { name: "vectorStoreId", type: "text", desc: "The vector store ID." },
            { name: "batchId", type: "text", desc: "The batch ID being processed." },
            { name: "status", type: "text", desc: "Current status: 'in_progress', 'completed', 'failed', 'cancelled'." },
            { name: "fileCountsJson", type: "text", desc: "JSON with file counts: in_progress, completed, failed, cancelled, total." },
            { name: "rawResponse", type: "text", desc: "Full JSON response." }
        ],
        image: "VectorStoreFileBatchStatus_Event.png"
    },
    {
        id: "VectorStoreFileBatchCompleted",
        name: "VectorStoreFileBatchCompleted",
        description: "Fired when a Vector Store file batch has completed successfully. Files are ready! ✅",
        params: [
            { name: "vectorStoreId", type: "text", desc: "The vector store ID." },
            { name: "batchId", type: "text", desc: "The completed batch ID." },
            { name: "fileCountsJson", type: "text", desc: "JSON with final file counts." },
            { name: "rawResponse", type: "text", desc: "Full JSON response." }
        ],
        image: "VectorStoreFileBatchCompleted_Event.png"
    },
    {
        id: "VectorStoreFileBatchFailed",
        name: "VectorStoreFileBatchFailed",
        description: "Fired if a Vector Store file batch fails or polling times out.",
        params: [
            { name: "vectorStoreId", type: "text", desc: "The vector store ID." },
            { name: "batchId", type: "text", desc: "The failed batch ID." },
            { name: "status", type: "text", desc: "Final status: 'failed', 'cancelled', or 'polling_timed_out'." },
            { name: "lastErrorJsonOrMessage", type: "text", desc: "Error details or timeout message." },
            { name: "rawResponse", type: "text", desc: "Full JSON response." }
        ],
        image: "VectorStoreFileBatchFailed_Event.png"
    },
    {
        id: "FileRemovedFromVectorStore",
        name: "FileRemovedFromVectorStore",
        description: "Triggered when a file is successfully removed from a Vector Store.",
        params: [
            { name: "vectorStoreId", type: "text", desc: "The vector store the file was removed from." },
            { name: "fileId", type: "text", desc: "The file ID that was removed." },
            { name: "deleted", type: "boolean", desc: "TRUE if successfully removed, FALSE otherwise." },
            { name: "rawResponse", type: "text", desc: "Full JSON response." }
        ],
        image: "FileRemovedFromVectorStore_Event.png"
    },
    {
        id: "ErrorOccurred",
        name: "ErrorOccurred",
        description: "Triggered when an error occurs during an API call. Check blockName to see which method failed.",
        params: [
            { name: "blockName", type: "text", desc: "Name of the method/block that caused the error (e.g., 'CreateAssistant')." },
            { name: "errorMessage", type: "text", desc: "Human-readable error description." },
            { name: "responseCode", type: "number", desc: "HTTP response code (0 if network error, 401 for auth, 429 for rate limit)." },
            { name: "rawResponse", type: "text", desc: "Full API error response JSON for debugging." }
        ],
        image: "ErrorOccurred_Event.png"
    },
    {
        id: "ApiKeyValidationResult",
        name: "ApiKeyValidationResult",
        description: "Fired after attempting to validate the API key with ValidateApiKey method.",
        params: [
            { name: "isValid", type: "boolean", desc: "TRUE if API key is valid and active, FALSE otherwise." },
            { name: "message", type: "text", desc: "Description of the validation result or error." },
            { name: "rawResponse", type: "text", desc: "Full API response for debugging." }
        ],
        image: "ApiKeyValidationResult_Event.png"
    }
];

// Image base path
const IMAGES_PATH = "./images/";

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderMethods();
    renderEvents();
    initSidebar();
    initSearch();
    initBackToTop();
    initSmoothScroll();
});

// Initialize Navigation
function initNavigation() {
    const methodsNav = document.getElementById('methods-nav');
    const eventsNav = document.getElementById('events-nav');

    methods.forEach(method => {
        methodsNav.innerHTML += `
            <li><a href="#method-${method.id}" class="nav-link-sub">${method.name}</a></li>
        `;
    });

    events.forEach(event => {
        eventsNav.innerHTML += `
            <li><a href="#event-${event.id}" class="nav-link-sub">${event.name}</a></li>
        `;
    });
}

// Render Methods
function renderMethods() {
    const container = document.getElementById('methods-content');
    container.innerHTML = methods.map(method => createBlockCard(method, 'method')).join('');
}

// Render Events
function renderEvents() {
    const container = document.getElementById('events-content');
    container.innerHTML = events.map(event => createBlockCard(event, 'event')).join('');
}

// Create Block Card HTML
function createBlockCard(item, type) {
    const badgeClass = type === 'method' ? 'badge-method' : 'badge-event';
    const badgeText = type === 'method' ? 'Method' : 'Event';
    const icon = type === 'method' ? 'code' : 'bolt';

    let paramsHtml = '';
    if (item.params && item.params.length > 0) {
        paramsHtml = `
            <table class="params-table">
                <thead>
                    <tr>
                        <th>Parameter</th>
                        <th>Type</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody>
                    ${item.params.map(p => `
                        <tr>
                            <td><span class="param-name">${p.name}</span></td>
                            <td><span class="param-type">${p.type}</span></td>
                            <td class="text-sm text-gray-600">${p.desc || ''}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } else {
        paramsHtml = '<p class="text-sm text-google-gray italic">No parameters</p>';
    }

    return `
        <div id="${type}-${item.id}" class="block-card scroll-mt-24 fade-in">
            <div class="block-card-header">
                <div class="block-card-title">
                    <span class="material-icons text-google-${type === 'method' ? 'blue' : 'yellow'}">${icon}</span>
                    ${item.name}
                </div>
                <span class="block-card-badge ${badgeClass}">${badgeText}</span>
            </div>
            <div class="block-card-body">
                <p class="block-card-description">${item.description}</p>
                ${paramsHtml}
                <div class="block-card-image">
                    <img src="${IMAGES_PATH}${item.image}" alt="${item.name} block" loading="lazy" 
                         onerror="this.parentElement.style.display='none'">
                </div>
            </div>
        </div>
    `;
}

// Sidebar Toggle
function initSidebar() {
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    menuToggle?.addEventListener('click', () => {
        sidebar.classList.toggle('-translate-x-full');
        sidebar.classList.toggle('translate-x-0');
        overlay.classList.toggle('hidden');
    });

    overlay?.addEventListener('click', () => {
        sidebar.classList.add('-translate-x-full');
        sidebar.classList.remove('translate-x-0');
        overlay.classList.add('hidden');
    });

    // Close sidebar on nav link click (mobile)
    document.querySelectorAll('.nav-link, .nav-link-sub').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 1024) {
                sidebar.classList.add('-translate-x-full');
                sidebar.classList.remove('translate-x-0');
                overlay.classList.add('hidden');
            }
        });
    });
}

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('search-input');

    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        // Filter block cards
        document.querySelectorAll('.block-card').forEach(card => {
            const text = card.textContent.toLowerCase();
            const title = card.querySelector('.block-card-title')?.textContent.toLowerCase() || '';
            if (query === '' || text.includes(query) || title.includes(query)) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
            }
        });

        // Filter sidebar navigation items
        document.querySelectorAll('.nav-link-sub').forEach(link => {
            const text = link.textContent.toLowerCase();
            if (query === '' || text.includes(query)) {
                link.style.display = 'block';
            } else {
                link.style.display = 'none';
            }
        });
    });

    // Also handle Enter key to scroll to first result
    searchInput?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const firstVisible = document.querySelector('.block-card[style*="display: block"], .block-card:not([style*="display: none"])');
            if (firstVisible) {
                firstVisible.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
}

// Back to Top Button
function initBackToTop() {
    const btn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.classList.remove('opacity-0', 'pointer-events-none');
            btn.classList.add('opacity-100');
        } else {
            btn.classList.add('opacity-0', 'pointer-events-none');
            btn.classList.remove('opacity-100');
        }
    });

    btn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Smooth Scroll + Active Nav Highlighting
function initSmoothScroll() {
    // Highlight active section in navigation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;

                // Update active nav link
                document.querySelectorAll('.nav-link, .nav-link-sub').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { rootMargin: '-20% 0px -70% 0px' });

    // Observe all sections
    document.querySelectorAll('section[id], .block-card[id]').forEach(section => {
        observer.observe(section);
    });
}
