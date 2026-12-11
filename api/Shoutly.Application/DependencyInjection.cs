using Microsoft.Extensions.DependencyInjection;
using Shoutly.Application.Interfaces;
using Shoutly.Application.Services;

namespace Shoutly.Application
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddApplication(this IServiceCollection services)
        {
            services.AddScoped<IOverlayService, OverlayService>();

            return services;
        }
    }
}
