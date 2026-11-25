using Microsoft.AspNetCore.Mvc;

namespace Shoutly.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class TriggerController : ControllerBase
    {
        [HttpPost]
        public async Task<IActionResult> TriggerEvent()
        {
            return await Task.FromResult(Ok("Event triggered successfully."));
        }
    }
}
