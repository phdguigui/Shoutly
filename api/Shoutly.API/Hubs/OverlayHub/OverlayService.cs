using Microsoft.AspNetCore.SignalR;
using Shoutly.Application.Interfaces;

namespace Shoutly.API.Hubs.OverlayHub
{
    public class OverlayService : IOverlayService
    {
        private readonly IHubContext<OverlayHub> _hubContext;
        public OverlayService(IHubContext<OverlayHub> hubContext)
        {
            _hubContext = hubContext;
        }

        public async Task NotifyResub(string code)
        {
            await _hubContext.Clients
                .Group(code)
                .SendAsync("Resub");
        }
    }
}
