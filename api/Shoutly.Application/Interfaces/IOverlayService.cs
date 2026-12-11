namespace Shoutly.Application.Interfaces
{
    public interface IOverlayService
    {
        public Task NotifyResub(string code);
    }
}
