using Microsoft.AspNetCore.SignalR;

namespace Shoutly.API.Hubs.OverlayHub
{
    public class OverlayHub : Hub
    {
        public async Task JoinStreamer(string code)
        {
            await Groups.AddToGroupAsync(
                Context.ConnectionId,
                code
            );
        }

        public async Task LeaveStreamer(string code)
        {
            await Groups.RemoveFromGroupAsync(
                Context.ConnectionId,
                code
            );
        }
    }
}
