import * as vscode from 'vscode';
import { GeminiClient } from './gemini-client';
import * as fs from 'fs';
import * as path from 'path';

let geminiClient: GeminiClient;

export function activate(context: vscode.ExtensionContext) {
    console.log('ErrorBhiBolega extension is now active!');

    // Initialize Gemini client
    geminiClient = new GeminiClient();

    // Register commands
    const explainErrorCommand = vscode.commands.registerCommand('errorbhibolega.explainError', async () => {
        await explainError();
    });

    const helloWorldCommand = vscode.commands.registerCommand('errorbhibolega.helloWorld', () => {
        vscode.window.showInformationMessage('Hello World from ErrorBhiBolega! 🎉');
    });

    // Register status bar item
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.text = "$(bug) ErrorBhiBolega";
    statusBarItem.tooltip = "Click to explain the latest error";
    statusBarItem.command = "errorbhibolega.explainError";
    statusBarItem.show();

    context.subscriptions.push(
        explainErrorCommand,
        helloWorldCommand,
        statusBarItem
    );
}

async function explainError() {
    try {
        // Get error from user
        const errorMessage = await vscode.window.showInputBox({
            prompt: 'Enter the error message you want explained',
            placeHolder: 'Paste your error here...'
        });

        if (!errorMessage) {
            return;
        }

        // Load error dataset
        const datasetPath = path.join(__dirname, 'error-dataset.json');
        if (!fs.existsSync(datasetPath)) {
            vscode.window.showErrorMessage('Error dataset not found!');
            return;
        }

        const datasetContent = fs.readFileSync(datasetPath, 'utf8');
        const dataset = JSON.parse(datasetContent);

        // Check for matching error
        const matchingError = await geminiClient.findMatchingError(errorMessage, dataset.errors);
        
        if (matchingError) {
            const panel = vscode.window.createWebviewPanel(
                'errorExplanation',
                'Error Explanation',
                vscode.ViewColumn.One,
                {}
            );

            panel.webview.html = getWebviewContent(matchingError);
        } else {
            // Use Gemini for custom explanation
            const explanation = await geminiClient.explainError(errorMessage);
            vscode.window.showInformationMessage(explanation);
        }

    } catch (error) {
        console.error('Error explaining error:', error);
        vscode.window.showErrorMessage('Failed to explain error. Please try again.');
    }
}

function getWebviewContent(error: any): string {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Error Explanation</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            padding: 20px;
            background-color: #1e1e1e;
            color: #d4d4d4;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
        }
        .error-card {
            background: #252526;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
            border-left: 4px solid #007acc;
        }
        .severity {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .severity.low { background: #4caf50; color: white; }
        .severity.medium { background: #ff9800; color: white; }
        .severity.high { background: #f44336; color: white; }
        .fix-section {
            background: #2d2d30;
            padding: 15px;
            border-radius: 4px;
            margin-top: 15px;
        }
        pre {
            background: #1e1e1e;
            padding: 10px;
            border-radius: 4px;
            overflow-x: auto;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚨 Error Explanation</h1>
        
        <div class="error-card">
            <span class="severity ${error.severity}">${error.severity.toUpperCase()}</span>
            <h3>English Explanation</h3>
            <p>${error.en}</p>
            
            <h3>हिंदी में समझाओ भाई!</h3>
            <p style="font-style: italic;">${error.hi}</p>
            
            <div class="fix-section">
                <h4>🔧 Fix</h4>
                <p>${error.fix}</p>
            </div>
            
            <p><strong>Language:</strong> ${error.language}</p>
        </div>
    </div>
</body>
</html>
    `;
}

export function deactivate() {
    console.log('ErrorBhiBolega extension deactivated');
}
