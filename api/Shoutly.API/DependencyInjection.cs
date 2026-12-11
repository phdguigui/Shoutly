using Shoutly.API.Hubs.OverlayHub;
using Shoutly.Application.Interfaces;

namespace Shoutly.API
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddApi(
            this IServiceCollection services)
        {
            services.AddScoped<IOverlayService, OverlayService>();

            return services;
        }
    }
}