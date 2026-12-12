using Microsoft.AspNetCore.Mvc;
using Shoutly.Application.Interfaces;

namespace Shoutly.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class TriggerController : ControllerBase
    {
        private readonly IOverlayService _overlayService;
        public TriggerController(IOverlayService overlayService)
        {
            _overlayService = overlayService;
        }

        [HttpPost]
        public async Task<IActionResult> TriggerEvent()
        {
            await _overlayService.NotifyResub("12345");

            return await Task.FromResult(Ok("Event triggered successfully."));
        }
    }
}
